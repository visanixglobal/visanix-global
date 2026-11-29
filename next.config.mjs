/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/webp', 'image/avif'],
    },
    async redirects() {
        return [
            {
                source: '/ptfe-supplier-gurugram',
                destination: '/ptfe-supplier-delhi',
                permanent: true,
            },
            {
                source: '/polymers/ptfe-supplier-gurugram',
                destination: '/ptfe-supplier-delhi',
                permanent: true,
            },
            {
                source: '/',
                destination: '/polymers',
                permanent: false,
            },
        ];
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
        ];
    },
};

export default nextConfig;
