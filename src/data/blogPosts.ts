export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    tag: string;
    readTime: string;
    posterPalette: [string, string]; // [primary, secondary] hex colours
}

export const blogPosts: BlogPost[] = [
    {
        slug: "future-of-webgl-and-react",
        title: "The Future of WebGL and React",
        excerpt:
            "Exploring how Three.js and React Three Fiber are democratizing 3D graphics on the web.",
        date: "Mar 12, 2026",
        tag: "Graphics",
        readTime: "8 min read",
        posterPalette: ["#00f0ff", "#0044ff"],
        content: `
## The New Dimension of the Web

WebGL has long been the domain of graphics engineers with deep OpenGL expertise. That changed when Three.js arrived, and it changed again — permanently — with React Three Fiber (R3F). By mapping Three.js concepts to React's declarative component model, R3F made 3D a first-class citizen of the component tree.

## Why React Three Fiber Changes Everything

In the old paradigm, a developer maintained a separate imperative loop: create a scene, add meshes, animate in \`requestAnimationFrame\`. With R3F, all of that becomes JSX:

\`\`\`jsx
<Canvas>
  <mesh rotation={[0, time, 0]}>
    <sphereGeometry args={[1, 64, 64]} />
    <meshStandardMaterial color="#00f0ff" wireframe />
  </mesh>
</Canvas>
\`\`\`

State, props, hooks — they all just work. The reconciler handles object creation and disposal.

## The Performance Frontier

The next frontier is GPU-driven performance optimisation. Techniques like instanced meshes for thousands of objects, Draco compression for models, and WASM-powered physics (Rapier) are now accessible to any React developer.

## What's Coming

Expect to see 3D embedded in every production application — not as a gimmick, but as the primary visual language. Spatial interfaces, 3D data visualisation, immersive e-commerce — all of it is now feasible for a solo frontend engineer.
    `.trim(),
    },
    {
        slug: "future-of-web3-and-blockchain-security",
        title: "The Future of Web3 and Blockchain Security",
        excerpt:
            "Exploring how blockchain and the future of Web3 security will stop using phrases and start using biometrics and AI.",
        date: "Mar 30, 2026",
        tag: "Blockchain",
        readTime: "10 min read",
        posterPalette: ["#ff00ff", "#9900ff"],
        content: `
## The Phrase-Based Wallet is Dying

Seed phrases — 12 or 24 random words — are the keys to everything in Web3. They're also catastrophically fragile: one screenshot in the wrong place, one phishing site, and your entire on-chain identity is gone. The industry has tolerated this because there was no better primitive. That era is ending.

## Biometric Authentication at the Protocol Level

Passkeys (WebAuthn) are now being embedded directly into wallet infrastructure. Instead of signing transactions with a seed phrase, users authenticate with device biometrics — Face ID, fingerprint, TouchID. The cryptographic key never leaves the Secure Enclave. Phishing becomes structurally impossible.

Projects like Privy and Turnkey are building custodial key infrastructure where the private key is split using MPC (Multi-Party Computation) — no single entity ever holds the full key, and signing requires biometric confirmation.

## AI-Powered Threat Detection

Smart contract vulnerabilities — reentrancy, integer overflow, flash loan exploits — have drained billions from protocols. AI models trained on historical exploit patterns can now audit contracts in real time, flag suspicious transaction sequences, and even auto-pause contracts when anomalous behaviour is detected.

## The Road Ahead

The convergence of ZK proofs (for privacy-preserving identity), biometrics (for usable security), and AI-driven threat detection will produce a Web3 security stack that is both more secure and more user-friendly than today's web2 alternatives. The mainstream moment for blockchain is not a matter of *if*, but *when* this stack matures.
    `.trim(),
    },
    {
        slug: "optimizing-nextjs-for-interactivity",
        title: "Optimizing Next.js for Interactivity",
        excerpt:
            "A deep dive into server components and client-side motion orchestration.",
        date: "Feb 28, 2026",
        tag: "Next.js",
        readTime: "6 min read",
        posterPalette: ["#00ff88", "#00f0ff"],
        content: `
## Server Components Changed the Game

Next.js 13+ App Router introduced React Server Components (RSC) — components that render entirely on the server and send zero JavaScript to the client. The implication for performance is enormous: a heavy data-fetching component becomes a server-only module, and the client bundle shrinks accordingly.

## Client Islands Strategy

The optimal architecture treats interactivity as explicit islands in a sea of static HTML. Mark only the components that need client-side state or browser APIs with \`"use client"\`. Everything else — layout, typography, server-fetched data — renders on the server.

## Motion Orchestration Without Jank

Framer Motion's \`LazyMotion\` and \`domAnimation\` features allow you to tree-shake the animation library down to ~6kb for basic animations. Combined with \`AnimatePresence\` for exit animations and \`useInView\` for scroll-triggered reveals, you get cinema-quality motion at minimal cost.

\`\`\`tsx
<LazyMotion features={domAnimation}>
  <m.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  />
</LazyMotion>
\`\`\`

## Streaming and Suspense

RSC streaming allows the server to flush HTML in chunks as data becomes available. Wrap slow data-fetching components in \`<Suspense>\` with a meaningful skeleton fallback, and users see content immediately, even over slow connections.

## Measuring It

Use Vercel's Speed Insights or Lighthouse CI in your pipeline. Target: LCP < 2.5s, CLS < 0.1, INP < 200ms. These aren't aspirational — they're achievable with the patterns above.
    `.trim(),
    },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((p) => p.slug === slug);
}
