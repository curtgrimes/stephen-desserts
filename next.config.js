module.exports = {
  reactStrictMode: true,
  // Next.js 16 auto-generates an AGENTS.md for AI coding agents on every
  // build/dev run; opted out to keep the repo clean. Both knobs are needed:
  // agentRules covers the rules block, experimental.agentUpgrade the
  // upgrade-reminders block.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};
