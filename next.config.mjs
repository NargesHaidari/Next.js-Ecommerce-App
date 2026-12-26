const nextConfig = {
  images: {
    // Admins can paste any image URL, so every https host is allowed
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
}

export default nextConfig
