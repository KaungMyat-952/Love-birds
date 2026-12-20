window.LDR_CONFIG = {
  RELAY_URL: 'https://ldr-relay.neofusion-mm.workers.dev',
  getTopicName(room) {
    const clean = String(room || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return `ldr-quicktap-v1-${clean || 'default'}`;
  }
};
