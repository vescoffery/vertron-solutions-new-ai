/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/intake',
        destination: 'https://docs.google.com/forms/d/e/1FAIpQLSda_kNRSjGS8N57_Eb-SRIPCrJKdIUHAOX0fDnA4rgQkfm2zA/viewform',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig
