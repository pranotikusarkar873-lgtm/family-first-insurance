import { addWebLeadToFirestore } from '../config/firebase';

export function syncLeadToCRM(payload) {
  const timestampId = payload.timestamp || Date.now();
  const fullName = (payload.fullName || payload.name || '').trim();
  const parts = fullName.split(/\s+/);
  const firstName = parts[0] || 'Web';
  const lastName = parts.slice(1).join(' ') || 'User';
  const service = payload.serviceRequired || payload.service || 'Health Insurance Planning';
  const phone = payload.phone || payload.mobile || '';
  const email = payload.email || '';

  // 0. Non-blocking Firestore sync
  addWebLeadToFirestore({
    name: fullName,
    fullName: fullName,
    phone: phone,
    mobile: phone,
    email: email,
    serviceRequired: service,
    stage: 'OPEN',
    notes: payload.notes || `Book Free Consultation: ${service}`
  }).catch((e) => console.warn("Firestore sync notice:", e));

  // 1. Store in rahul_kulkarni_leads
  try {
    const leads = JSON.parse(localStorage.getItem('rahul_kulkarni_leads') || '[]');
    leads.push({
      id: timestampId,
      name: fullName,
      phone: phone,
      email: email,
      service: service,
      date: new Date().toISOString(),
      type: payload.type || 'Consultation'
    });
    localStorage.setItem('rahul_kulkarni_leads', JSON.stringify(leads));
  } catch (e) {}

  // 2. Format InsuMitra Lead card object
  const newInsuMitraLead = {
    id: 'lead_web_' + timestampId,
    stage: 'OPEN',
    uiStage: 'New',
    createdAt: new Date().toISOString(),
    notes: payload.notes || `Book Free Consultation: ${service}`,
    interests: [service],
    contact: {
      id: 'contact_web_' + timestampId,
      firstName: firstName,
      lastName: lastName,
      phone: phone,
      email: email || undefined,
      tags: ['Website Consultation', service]
    },
    plan: {
      name: service,
      category: service.toUpperCase().includes('HEALTH') ? 'HEALTH' : 'LIFE'
    }
  };

  // 3. Save directly to local storage keys
  try {
    const existingInsuLeads = JSON.parse(localStorage.getItem('insumitra_local_leads') || '[]');
    const updatedInsuLeads = [newInsuMitraLead, ...existingInsuLeads];
    localStorage.setItem('insumitra_local_leads', JSON.stringify(updatedInsuLeads));
  } catch (e) {}

  try {
    localStorage.setItem('pending_web_lead', JSON.stringify(payload));
    localStorage.setItem('consultation_lead', JSON.stringify(payload));
    localStorage.setItem('family_first_lead', JSON.stringify(payload));
  } catch (e) {}

  // 4. Send BroadcastChannel
  try {
    const channel = new BroadcastChannel('consultation_leads_channel');
    channel.postMessage({ type: 'NEW_LEAD', payload, card: newInsuMitraLead });
    channel.close();
  } catch (e) {}

  // 5. Send postMessage to windows
  try {
    window.postMessage({ type: 'NEW_LEAD', payload, card: newInsuMitraLead }, '*');
    if (window.opener) window.opener.postMessage({ type: 'NEW_LEAD', payload, card: newInsuMitraLead }, '*');
    if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'NEW_LEAD', payload, card: newInsuMitraLead }, '*');
  } catch (e) {}

  // 6. Cross-port Relay: dynamically attempt relay to common frontend CRM ports
  const commonPorts = ['5173', '3000', '5174', '8080', '5175'];
  commonPorts.forEach(port => {
    try {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = `http://localhost:${port}/leads`;
      document.body.appendChild(iframe);
      iframe.onload = () => {
        try {
          iframe.contentWindow.postMessage({ type: 'NEW_LEAD', payload, card: newInsuMitraLead }, '*');
        } catch (err) {}
        setTimeout(() => iframe.remove(), 2500);
      };
      // fallback cleanup if port not active
      setTimeout(() => { if (iframe.parentNode) iframe.remove(); }, 3000);
    } catch (e) {}
  });

  // 7. Direct call if same tab context
  if (typeof window.createWebConsultationLead === 'function') {
    try {
      window.createWebConsultationLead(payload);
    } catch (e) {}
  }
}
