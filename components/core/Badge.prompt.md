The signature glowing badge — status, priority, source, platform. Bright `-400` text on a near-black tinted fill with a tinted border; that contrast is what makes it pop.
```jsx
<Badge tone="red" variant="tint">Critical</Badge>
<Badge tone="amber" dot weight={600}>High</Badge>
<Badge tone="violet" size="md" icon={<Icon name="User" size={13}/>}>User</Badge>
<Badge tone="amber" shade={300} size="md">OpenClaw</Badge>
<Badge tone="emerald" variant="tint" shape="pill" size="md">7 open</Badge>
```
Tone map: critical/urgent=red · high=orange (To-Do) or amber (Tasks) · medium=amber (To-Do) or blue (Tasks) · low=zinc · AI/User=violet · OpenClaw=amber 300 · Reference=orange/amber · Published/live=green · Scheduled/Twitter=blue · LinkedIn=indigo-ish violet · YouTube=red.
