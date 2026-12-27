/* @ds-bundle: {"format":4,"namespace":"MissionControl_230c38","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"AreaChart","sourcePath":"components/charts/AreaChart.jsx"},{"name":"BarChart","sourcePath":"components/charts/BarChart.jsx"},{"name":"DonutChart","sourcePath":"components/charts/DonutChart.jsx"},{"name":"Sparkline","sourcePath":"components/charts/Sparkline.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"CountBadge","sourcePath":"components/core/CountBadge.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Kbd","sourcePath":"components/core/Kbd.jsx"},{"name":"LiveBadge","sourcePath":"components/core/LiveBadge.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"StatCard","sourcePath":"components/data/StatCard.jsx"},{"name":"Table","sourcePath":"components/data/Table.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"FilterTabs","sourcePath":"components/forms/FilterTabs.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/forms/Tabs.jsx"},{"name":"ToggleGroup","sourcePath":"components/forms/ToggleGroup.jsx"},{"name":"ActivityFeed","sourcePath":"components/motion/ActivityFeed.jsx"},{"name":"ProgressBar","sourcePath":"components/motion/ProgressBar.jsx"},{"name":"PulseGraph","sourcePath":"components/motion/PulseGraph.jsx"},{"name":"Spinner","sourcePath":"components/motion/Spinner.jsx"},{"name":"StatusOrb","sourcePath":"components/motion/StatusOrb.jsx"},{"name":"StreamingText","sourcePath":"components/motion/StreamingText.jsx"},{"name":"Drawer","sourcePath":"components/overlays/Drawer.jsx"},{"name":"DropdownMenu","sourcePath":"components/overlays/DropdownMenu.jsx"},{"name":"Modal","sourcePath":"components/overlays/Modal.jsx"},{"name":"Tooltip","sourcePath":"components/overlays/Tooltip.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"9df5a2d9fe84","components/charts/AreaChart.jsx":"25c2a648625f","components/charts/BarChart.jsx":"b9b581f77ac0","components/charts/DonutChart.jsx":"565e7349527b","components/charts/Sparkline.jsx":"40de2d06ab72","components/core/Badge.jsx":"4f089cc99bd3","components/core/CountBadge.jsx":"b6a21b9af8ef","components/core/Icon.jsx":"8badc417ecbb","components/core/Kbd.jsx":"a986623261ed","components/core/LiveBadge.jsx":"351ed110acb3","components/core/Tag.jsx":"65528b57bc95","components/core/motion.js":"1cdbef4e3c1a","components/core/tone.js":"270b784755f3","components/data/Card.jsx":"7d58f12b59ca","components/data/StatCard.jsx":"c796c338ac6d","components/data/Table.jsx":"df18a4b0e2a9","components/forms/Checkbox.jsx":"455b2b07bd84","components/forms/FilterTabs.jsx":"355d969b02a8","components/forms/Input.jsx":"6a38ba79f0c9","components/forms/Select.jsx":"29e7077ca4df","components/forms/Switch.jsx":"319f7437aa05","components/forms/Tabs.jsx":"57200367c2a4","components/forms/ToggleGroup.jsx":"8873c92e6064","components/motion/ActivityFeed.jsx":"b0500ce92a75","components/motion/ProgressBar.jsx":"f625b8706ce0","components/motion/PulseGraph.jsx":"27a142999596","components/motion/Spinner.jsx":"498f0c5122c6","components/motion/StatusOrb.jsx":"b1f5a4238f39","components/motion/StreamingText.jsx":"71286252a22c","components/overlays/Drawer.jsx":"0294f5ce2eb9","components/overlays/DropdownMenu.jsx":"d0c44afa0b44","components/overlays/Modal.jsx":"db2064dafa77","components/overlays/Tooltip.jsx":"abe744b6d379","ui_kits/app/InventoryView.jsx":"5e2ccd426754","ui_kits/app/Shell.jsx":"4a8f56e42527","ui_kits/app/TasksView.jsx":"bff934bb2aa3","ui_kits/app/TodoView.jsx":"e1a8bb8a90ae"},"inlinedExternals":[],"unexposedExports":[{"name":"mix","sourcePath":"components/core/tone.js"},{"name":"mixc","sourcePath":"components/core/motion.js"},{"name":"toneStyle","sourcePath":"components/core/tone.js"},{"name":"toneVar","sourcePath":"components/core/tone.js"},{"name":"useEntered","sourcePath":"components/core/motion.js"},{"name":"useReducedMotion","sourcePath":"components/core/motion.js"},{"name":"useWidth","sourcePath":"components/core/motion.js"}]} */

(() => {

const __ds_ns = (window.MissionControl_230c38 = window.MissionControl_230c38 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
const mix = (v, p) => `color-mix(in srgb, var(--${v}) ${p}%, transparent)`;
const V = {
  default: {
    background: 'var(--bg-card)',
    borderColor: 'var(--border)',
    color: 'var(--text-secondary)'
  },
  ghost: {
    background: 'transparent',
    borderColor: 'var(--border)',
    color: 'var(--text-secondary)'
  },
  primary: {
    background: mix('blue-500', 10),
    borderColor: mix('blue-500', 40),
    color: 'var(--blue-400)'
  },
  ai: {
    background: mix('violet-950', 40),
    borderColor: mix('violet-900', 60),
    color: 'var(--violet-300)'
  },
  success: {
    background: mix('emerald-500', 15),
    borderColor: mix('emerald-500', 30),
    color: 'var(--emerald-400)'
  },
  danger: {
    background: mix('red-950', 20),
    borderColor: mix('red-900', 40),
    color: 'var(--red-400)'
  },
  solid: {
    background: 'var(--blue-600)',
    borderColor: 'var(--blue-600)',
    color: '#fff'
  }
};
const H = {
  default: {
    background: 'var(--bg-card-hover)',
    color: 'var(--text-primary)'
  },
  ghost: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)'
  },
  primary: {
    background: mix('blue-500', 20)
  },
  ai: {
    background: mix('violet-950', 70)
  },
  success: {
    background: mix('emerald-500', 25)
  },
  danger: {
    background: mix('red-950', 40)
  },
  solid: {
    background: 'var(--blue-500)'
  }
};
const S = {
  sm: {
    padding: '5px 10px',
    fontSize: 12,
    gap: 6
  },
  md: {
    padding: '7px 12px',
    fontSize: 13,
    gap: 7
  },
  lg: {
    padding: '8px 14px',
    fontSize: 14,
    gap: 8
  }
};
function Button({
  variant = 'default',
  size = 'sm',
  icon = null,
  trailing = null,
  disabled = false,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid',
      borderRadius: 6,
      fontFamily: 'var(--font-sans)',
      fontWeight: variant === 'default' || variant === 'ghost' ? 400 : 500,
      lineHeight: '18px',
      cursor: disabled ? 'default' : 'pointer',
      whiteSpace: 'nowrap',
      opacity: disabled ? 0.4 : 1,
      transition: 'background-color 150ms, color 150ms',
      ...S[size],
      ...V[variant],
      ...(h && !disabled ? H[variant] : {}),
      ...style
    }
  }, icon, children, trailing);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/CountBadge.jsx
try { (() => {
/** Round tabular count — blue (sidebar nav) or neutral (kanban column headers). */
function CountBadge({
  count,
  tone = 'blue',
  style
}) {
  const s = tone === 'neutral' ? {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-muted)'
  } : {
    background: 'color-mix(in srgb, var(--blue-400) 20%, transparent)',
    color: 'var(--blue-400)',
    border: '1px solid transparent'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 20,
      height: 20,
      padding: '0 5px',
      borderRadius: 9999,
      fontSize: 10,
      fontWeight: 600,
      fontVariantNumeric: 'tabular-nums',
      ...s,
      ...style
    }
  }, count);
}
Object.assign(__ds_scope, { CountBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/CountBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
/** Renders a Lucide icon by PascalCase name. Requires the Lucide UMD script on the page (window.lucide). */
function Icon({
  name,
  size = 14,
  strokeWidth = 2,
  color = 'currentColor',
  style,
  ...rest
}) {
  const node = typeof window !== 'undefined' && window.lucide && window.lucide.icons ? window.lucide.icons[name] : null;
  let kids = [];
  if (node) {
    kids = node[0] === 'svg' ? node[2] || [] : node;
  }
  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style: {
      flexShrink: 0,
      display: 'block',
      ...style
    },
    'aria-hidden': true,
    ...rest
  }, kids.map(([t, a], i) => React.createElement(t, {
    key: i,
    ...a
  })));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Kbd.jsx
try { (() => {
/** Keyboard hint (⌘K, ^T, ESC). */
function Kbd({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("kbd", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 4px',
      borderRadius: 4,
      background: 'var(--border)',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      lineHeight: '16px',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Kbd });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Kbd.jsx", error: String((e && e.message) || e) }); }

// components/core/LiveBadge.jsx
try { (() => {
/** Pulsing dot + label for connected streams. */
function LiveBadge({
  label = 'Live',
  tone = 'blue',
  pulse = true,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 10,
      lineHeight: '16px',
      color: `var(--${tone}-400)`,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: pulse ? 'animate-pulse' : '',
    style: {
      width: 6,
      height: 6,
      borderRadius: 9999,
      background: `var(--${tone}-400)`
    }
  }), label);
}
Object.assign(__ds_scope, { LiveBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/LiveBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
/** Recessive metadata tag (task labels, #hashtags). */
function Tag({
  children,
  icon = true,
  hash = false,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '2px 8px',
      borderRadius: 4,
      background: 'var(--bg-base)',
      border: '1px solid var(--border-subtle)',
      fontSize: 10,
      lineHeight: '16px',
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon && !hash && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Tag",
    size: 10
  }), hash ? '#' : '', children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/motion.js
try { (() => {
const q = () => typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
/** true when the OS asks for reduced motion; JS-driven animations should skip to their end state. */
function useReducedMotion() {
  const [r, setR] = React.useState(() => {
    const m = q();
    return m ? m.matches : false;
  });
  React.useEffect(() => {
    const m = q();
    if (!m) return;
    const f = e => setR(e.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return r;
}
/** false on first paint, true two frames later (or immediately under reduced motion) — drives draw-in transitions. Re-arms when key changes. */
function useEntered(key) {
  const rm = useReducedMotion();
  const [on, setOn] = React.useState(rm);
  React.useEffect(() => {
    if (rm) {
      setOn(true);
      return;
    }
    setOn(false);
    let b;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setOn(true));
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, [key, rm]);
  return [on, rm];
}
/** Tracks an element's content width. */
function useWidth(initial = 600) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(initial);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(e => setW(Math.max(60, Math.floor(e[0].contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}
const mixc = (v, p) => `color-mix(in srgb, var(--${v}) ${p}%, transparent)`;
Object.assign(__ds_scope, { useReducedMotion, useEntered, useWidth, mixc });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/motion.js", error: String((e && e.message) || e) }); }

// components/charts/AreaChart.jsx
try { (() => {
function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const m = v / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
}
/** Multi-series line/area chart. Lines draw in, fills fade up, hover shows a crosshair readout. Fills container width. */
function AreaChart({
  series = [],
  labels = [],
  height = 200,
  fill = true,
  yTicks = 4,
  format = v => v,
  style
}) {
  const [ref, w] = __ds_scope.useWidth(600);
  const [hi, setHi] = React.useState(null);
  const [on, rm] = __ds_scope.useEntered(JSON.stringify(series.map(s => s.data)));
  const uid = React.useId().replace(/:/g, '');
  const all = series.flatMap(s => s.data);
  const max = niceMax(Math.max(1, ...all));
  const L = 40,
    R = 8,
    T = 8,
    B = 22;
  const iw = Math.max(10, w - L - R),
    ih = height - T - B;
  const len = Math.max(labels.length, ...series.map(s => s.data.length), 2);
  const n = len - 1;
  const x = i => L + i * iw / n,
    y = v => T + ih - v / max * ih;
  const ticks = Array.from({
    length: yTicks + 1
  }, (_, i) => max * i / yTicks);
  const step = Math.max(1, Math.ceil(len / Math.max(2, Math.floor(iw / 56))));
  const mono = {
    fill: 'var(--text-muted)',
    fontSize: 10,
    fontFamily: 'var(--font-mono)'
  };
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round((e.clientX - r.left - L) / iw * n);
    setHi(i < 0 || i > n ? null : i);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      width: '100%',
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: height,
    style: {
      display: 'block'
    },
    onMouseMove: move,
    onMouseLeave: () => setHi(null)
  }, /*#__PURE__*/React.createElement("defs", null, series.map((s, k) => /*#__PURE__*/React.createElement("linearGradient", {
    key: k,
    id: uid + 'g' + k,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    style: {
      stopColor: `var(--${s.tone || 'blue'}-500)`,
      stopOpacity: .22
    }
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    style: {
      stopColor: `var(--${s.tone || 'blue'}-500)`,
      stopOpacity: 0
    }
  })))), ticks.map((t, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: L,
    x2: w - R,
    y1: y(t),
    y2: y(t),
    style: {
      stroke: i ? 'var(--border-subtle)' : 'var(--border)'
    }
  }), /*#__PURE__*/React.createElement("text", {
    x: L - 8,
    y: y(t),
    dy: "0.32em",
    textAnchor: "end",
    style: mono
  }, format(t)))), labels.map((l, i) => i % step === 0 && /*#__PURE__*/React.createElement("text", {
    key: i,
    x: x(i),
    y: height - 6,
    textAnchor: i === 0 ? 'start' : i === n ? 'end' : 'middle',
    style: mono
  }, l)), series.map((s, k) => {
    const t = s.tone || 'blue';
    const d = s.data.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
    return /*#__PURE__*/React.createElement("g", {
      key: k
    }, fill && /*#__PURE__*/React.createElement("path", {
      d: `${d} L${x(s.data.length - 1)} ${T + ih} L${x(0)} ${T + ih} Z`,
      style: {
        fill: `url(#${uid}g${k})`,
        opacity: on ? 1 : 0,
        transition: rm ? 'none' : `opacity .9s ease ${.4 + k * .15}s`
      }
    }), /*#__PURE__*/React.createElement("path", {
      d: d,
      pathLength: "1",
      style: {
        fill: 'none',
        stroke: `var(--${t}-400)`,
        strokeWidth: 1.75,
        strokeLinejoin: 'round',
        strokeLinecap: 'round',
        strokeDasharray: 1,
        strokeDashoffset: on ? 0 : 1,
        transition: rm ? 'none' : `stroke-dashoffset var(--dur-draw) var(--ease-out-expo) ${k * .15}s`
      }
    }));
  }), hi != null && /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
    x1: x(hi),
    x2: x(hi),
    y1: T,
    y2: T + ih,
    strokeDasharray: "3 3",
    style: {
      stroke: 'var(--text-muted)'
    }
  }), series.map((s, k) => s.data[hi] != null && /*#__PURE__*/React.createElement("circle", {
    key: k,
    cx: x(hi),
    cy: y(s.data[hi]),
    r: "3.5",
    strokeWidth: "2",
    style: {
      fill: 'var(--bg-card)',
      stroke: `var(--${s.tone || 'blue'}-400)`
    }
  })))), hi != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      left: Math.max(L, Math.min(x(hi) + 12, w - 150)),
      pointerEvents: 'none',
      background: 'var(--bg-card-hover)',
      border: '1px solid var(--border)',
      borderRadius: 6,
      padding: '6px 8px',
      fontSize: 11,
      minWidth: 130,
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      animation: 'fade-in .12s ease both'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      color: 'var(--text-muted)'
    }
  }, labels[hi]), series.map((s, k) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 9999,
      background: `var(--${s.tone || 'blue'}-400)`
    }
  }), s.name, /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: 'var(--font-mono)',
      color: 'var(--text-primary)'
    }
  }, format(s.data[hi]))))));
}
Object.assign(__ds_scope, { AreaChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/AreaChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/BarChart.jsx
try { (() => {
/** Vertical bars that grow up in a stagger. Glow recipe: tinted fill + bright -400 cap. Hover shows the value. */
function BarChart({
  data = [],
  tone = 'blue',
  height = 160,
  format = v => v,
  showValues = false,
  style
}) {
  const [on, rm] = __ds_scope.useEntered(data.map(d => d.value).join(','));
  const [hi, setHi] = React.useState(null);
  const max = Math.max(1, ...data.map(d => d.value));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 6,
      height,
      paddingTop: 18,
      boxShadow: 'inset 0 -1px 0 var(--border)'
    }
  }, data.map((d, i) => {
    const t = d.tone || tone;
    const a = hi === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      onMouseEnter: () => setHi(i),
      onMouseLeave: () => setHi(null),
      style: {
        flex: 1,
        minWidth: 0,
        height: '100%',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: '100%',
        maxWidth: 40,
        height: `${d.value / max * 100}%`,
        minHeight: 2
      }
    }, (showValues || a) && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        marginBottom: 4,
        fontSize: 10,
        fontFamily: 'var(--font-mono)',
        color: `var(--${t}-400)`,
        whiteSpace: 'nowrap',
        opacity: on ? 1 : 0,
        transition: 'opacity .3s ease'
      }
    }, format(d.value)), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        borderRadius: '4px 4px 0 0',
        background: __ds_scope.mixc(t + '-500', a ? 32 : 18),
        borderTop: `2px solid var(--${t}-400)`,
        transformOrigin: 'bottom',
        transform: `scaleY(${on ? 1 : 0})`,
        transition: rm ? 'none' : `transform .7s var(--ease-out-expo) ${i * 45}ms, background-color 150ms`
      }
    })));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, data.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      minWidth: 0,
      textAlign: 'center',
      fontSize: 10,
      fontFamily: 'var(--font-mono)',
      color: hi === i ? 'var(--text-secondary)' : 'var(--text-muted)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, d.label))));
}
Object.assign(__ds_scope, { BarChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/BarChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/DonutChart.jsx
try { (() => {
/** Donut with segments that sweep in. Hovering a segment or legend row focuses it in the centre readout. */
function DonutChart({
  data = [],
  size = 140,
  thickness = 14,
  label = 'Total',
  value,
  legend = true,
  format = v => v,
  style
}) {
  const [on, rm] = __ds_scope.useEntered(data.map(d => d.value).join(','));
  const [hi, setHi] = React.useState(null);
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = (size - thickness) / 2 - 2;
  const C = 2 * Math.PI * r;
  let acc = 0;
  const f = hi != null ? data[hi] : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      flexWrap: 'wrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      display: 'block',
      transform: 'rotate(-90deg)'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    strokeWidth: thickness,
    style: {
      stroke: 'var(--bg-card-hover)'
    }
  }), data.map((d, i) => {
    const len = d.value / total * C;
    const gap = data.length > 1 ? Math.min(3, len / 2) : 0;
    const off = acc;
    acc += len;
    const t = d.tone || 'blue';
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: size / 2,
      cy: size / 2,
      r: r,
      fill: "none",
      strokeWidth: hi === i ? thickness + 4 : thickness,
      onMouseEnter: () => setHi(i),
      onMouseLeave: () => setHi(null),
      style: {
        stroke: `var(--${t}-400)`,
        opacity: hi == null || hi === i ? 1 : .35,
        strokeDasharray: `${on ? Math.max(0, len - gap) : 0} ${C}`,
        strokeDashoffset: -off,
        transition: rm ? 'none' : `stroke-dasharray .9s var(--ease-out-expo) ${i * 90}ms, opacity 150ms, stroke-width 150ms`,
        cursor: 'default'
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      lineHeight: 1,
      fontVariantNumeric: 'tabular-nums',
      color: f ? `var(--${f.tone || 'blue'}-400)` : 'var(--text-primary)'
    }
  }, f ? format(f.value) : value ?? format(total)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      letterSpacing: '.05em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, f ? f.label : label))), legend && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      flex: 1,
      minWidth: 120
    }
  }, data.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onMouseEnter: () => setHi(i),
    onMouseLeave: () => setHi(null),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 12,
      color: hi === i ? 'var(--text-primary)' : 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 2,
      background: `var(--${d.tone || 'blue'}-400)`,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, d.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, Math.round(d.value / total * 100), "%")))));
}
Object.assign(__ds_scope, { DonutChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/DonutChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/Sparkline.jsx
try { (() => {
/** Minimal trend line that draws in left→right, with a soft area fill and a live end dot. fluid = fill container width. */
function Sparkline({
  data = [],
  tone = 'green',
  width = 120,
  height = 32,
  fluid = false,
  fill = true,
  dot = true,
  strokeWidth = 1.5,
  style
}) {
  const [ref, mw] = __ds_scope.useWidth(width);
  const W = fluid ? mw : width;
  const [on, rm] = __ds_scope.useEntered(data.join(','));
  const uid = React.useId().replace(/:/g, '');
  if (data.length < 2) return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      width: fluid ? '100%' : width,
      height,
      ...style
    }
  });
  const min = Math.min(...data),
    max = Math.max(...data),
    p = strokeWidth + 2;
  const sx = i => p + i * (W - 2 * p) / (data.length - 1),
    sy = v => height - p - (max === min ? .5 : (v - min) / (max - min)) * (height - 2 * p);
  const pts = data.map((v, i) => [sx(i), sy(v)]);
  const line = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  const last = pts[pts.length - 1];
  const c = `var(--${tone}-400)`;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      width: fluid ? '100%' : width,
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: W,
    height: height,
    style: {
      display: 'block',
      overflow: 'visible'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: 'sg' + uid,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    style: {
      stopColor: `var(--${tone}-500)`,
      stopOpacity: .25
    }
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    style: {
      stopColor: `var(--${tone}-500)`,
      stopOpacity: 0
    }
  }))), fill && /*#__PURE__*/React.createElement("path", {
    d: `${line} L${last[0]} ${height} L${pts[0][0]} ${height} Z`,
    style: {
      fill: `url(#sg${uid})`,
      opacity: on ? 1 : 0,
      transition: rm ? 'none' : 'opacity .8s ease .5s'
    }
  }), /*#__PURE__*/React.createElement("path", {
    d: line,
    pathLength: "1",
    style: {
      fill: 'none',
      stroke: c,
      strokeWidth,
      strokeLinejoin: 'round',
      strokeLinecap: 'round',
      strokeDasharray: 1,
      strokeDashoffset: on ? 0 : 1,
      transition: rm ? 'none' : 'stroke-dashoffset var(--dur-draw) var(--ease-out-expo)'
    }
  }), dot && /*#__PURE__*/React.createElement("circle", {
    cx: last[0],
    cy: last[1],
    r: "2.5",
    style: {
      fill: c,
      opacity: on ? 1 : 0,
      transition: rm ? 'none' : 'opacity .3s ease 1s'
    }
  })));
}
Object.assign(__ds_scope, { Sparkline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/Sparkline.jsx", error: String((e && e.message) || e) }); }

// components/core/tone.js
try { (() => {
// Tailwind-palette recipes the app uses for glowing accents. Tones: red, orange, amber, yellow, green, emerald, teal, sky, blue, violet, fuchsia, rose, zinc.
const mix = (v, p) => `color-mix(in srgb, var(--${v}) ${p}%, transparent)`;
function toneStyle(tone = 'blue', variant = 'soft', shade = 400) {
  if (tone === 'zinc' || tone === 'neutral') return {
    background: 'var(--bg-card-hover)',
    borderColor: 'var(--border)',
    color: 'var(--text-muted)'
  };
  if (variant === 'tint') return {
    background: mix(tone + '-500', 10),
    borderColor: mix(tone + '-500', 30),
    color: `var(--${tone}-${shade})`
  };
  if (variant === 'strong') return {
    background: mix(tone + '-500', 15),
    borderColor: mix(tone + '-500', 40),
    color: `var(--${tone}-${shade})`
  };
  return {
    background: mix(tone + '-950', 50),
    borderColor: mix(tone + '-900', 50),
    color: `var(--${tone}-${shade})`
  };
}
function toneVar(tone, shade) {
  return `var(--${tone}-${shade})`;
}
Object.assign(__ds_scope, { toneStyle, toneVar, mix });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/tone.js", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
const SIZES = {
  sm: {
    fontSize: 11,
    padding: '1px 6px',
    lineHeight: '16px',
    gap: 4
  },
  md: {
    fontSize: 12,
    padding: '3px 8px',
    lineHeight: '16px',
    gap: 5
  },
  lg: {
    fontSize: 14,
    padding: '4px 9px',
    lineHeight: '18px',
    gap: 6
  }
};
/** Glowing status/priority/source badge: bright -400 text on a dark tinted fill with a tinted 1px border. */
function Badge({
  tone = 'blue',
  variant = 'soft',
  size = 'sm',
  shape = 'rounded',
  dot = false,
  icon = null,
  shade = 400,
  weight = 500,
  children,
  style
}) {
  const t = __ds_scope.toneStyle(tone, variant, shade);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      whiteSpace: 'nowrap',
      border: '1px solid',
      borderRadius: shape === 'pill' ? 9999 : 6,
      fontFamily: 'var(--font-sans)',
      fontWeight: weight,
      fontVariantNumeric: 'tabular-nums',
      ...SIZES[size],
      ...t,
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 9999,
      background: tone === 'zinc' ? 'var(--zinc-500)' : __ds_scope.toneVar(tone, tone === 'blue' || tone === 'amber' ? 400 : 500),
      flexShrink: 0
    }
  }), icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
/** Universal container: bg-card, 1px border, rounded-xl. Optional tone tints the border (kanban columns, research panels). */
function Card({
  children,
  padding = 16,
  interactive = false,
  tone = null,
  toneFill = false,
  radius = 12,
  style,
  onClick
}) {
  const [h, setH] = React.useState(false);
  const border = tone ? `color-mix(in srgb, var(--${tone}-900) 40%, transparent)` : 'var(--border)';
  const bg = tone && toneFill ? `color-mix(in srgb, var(--${tone}-950) 25%, var(--bg-card))` : interactive && h ? 'var(--bg-card-hover)' : 'var(--bg-card)';
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: radius,
      padding,
      cursor: interactive ? 'pointer' : 'default',
      transition: 'background-color 150ms',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/StatCard.jsx
try { (() => {
/** KPI tile: icon + uppercase label, large value. Value can glow in a tone. */
function StatCard({
  icon,
  label,
  value,
  tone = null,
  style
}) {
  const c = tone ? `var(--${tone}-400)` : 'var(--text-primary)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 12,
      padding: '20px 20px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minWidth: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: tone ? c : 'var(--text-muted)'
    }
  }, icon), label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 600,
      lineHeight: 1,
      color: c,
      fontVariantNumeric: 'tabular-nums'
    }
  }, value));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/data/Table.jsx
try { (() => {
/** Data table in a bordered card. Click headers to sort (asc → desc → off). columns: {key,label,align,width,mono,muted,render,sortable,sortValue}. */
function Table({
  columns = [],
  rows = [],
  rowKey = 'id',
  onRowClick,
  dense = false,
  sortable = true,
  empty = 'No rows',
  maxHeight,
  style
}) {
  const [sort, setSort] = React.useState(null);
  const [hv, setHv] = React.useState(null);
  const data = React.useMemo(() => {
    if (!sort) return rows;
    const c = columns.find(c => c.key === sort.key);
    const g = c && c.sortValue ? c.sortValue : r => r[sort.key];
    return [...rows].sort((a, b) => {
      const x = g(a),
        y = g(b);
      return (x > y ? 1 : x < y ? -1 : 0) * sort.dir;
    });
  }, [rows, sort, columns]);
  const pad = dense ? '7px 12px' : '10px 12px';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      borderRadius: 12,
      overflow: 'auto',
      maxHeight,
      background: 'var(--bg-card)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 13,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => {
    const s = sort && sort.key === c.key;
    const can = sortable && c.sortable !== false;
    return /*#__PURE__*/React.createElement("th", {
      key: c.key,
      onClick: can ? () => setSort(s ? sort.dir === 1 ? {
        key: c.key,
        dir: -1
      } : null : {
        key: c.key,
        dir: 1
      }) : undefined,
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 1,
        textAlign: c.align || 'left',
        width: c.width,
        padding: pad,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '.05em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        cursor: can ? 'pointer' : 'default',
        color: s ? 'var(--text-primary)' : 'var(--text-secondary)',
        background: 'var(--bg-surface)',
        boxShadow: 'inset 0 -1px 0 var(--border)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4
      }
    }, c.label, s && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: sort.dir === 1 ? 'ChevronUp' : 'ChevronDown',
      size: 11
    })));
  }))), /*#__PURE__*/React.createElement("tbody", null, data.length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: columns.length,
    style: {
      padding: 24,
      textAlign: 'center',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, empty)) : data.map((r, i) => {
    const k = r[rowKey] ?? i;
    return /*#__PURE__*/React.createElement("tr", {
      key: k,
      onMouseEnter: () => setHv(k),
      onMouseLeave: () => setHv(null),
      onClick: onRowClick ? () => onRowClick(r) : undefined,
      style: {
        background: hv === k ? 'var(--bg-card-hover)' : 'transparent',
        cursor: onRowClick ? 'pointer' : 'default',
        transition: 'background-color 150ms'
      }
    }, columns.map(c => /*#__PURE__*/React.createElement("td", {
      key: c.key,
      style: {
        padding: pad,
        textAlign: c.align || 'left',
        borderTop: i ? '1px solid var(--border-subtle)' : 'none',
        whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums',
        fontFamily: c.mono ? 'var(--font-mono)' : 'inherit',
        fontSize: c.mono ? 12 : 13,
        color: c.muted ? 'var(--text-secondary)' : 'var(--text-primary)'
      }
    }, c.render ? c.render(r) : r[c.key])));
  }))));
}
Object.assign(__ds_scope, { Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Table.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/** 16px rounded checkbox; checked = tinted glow fill with a bright -400 check. */
function Checkbox({
  checked = false,
  onChange,
  label,
  tone = 'blue',
  indeterminate = false,
  disabled = false,
  style
}) {
  const on = checked || indeterminate;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? .4 : 1,
      fontSize: 13,
      color: 'var(--text-secondary)',
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      flexShrink: 0,
      borderRadius: 4,
      border: '1px solid',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: on ? __ds_scope.mixc(tone + '-500', 15) : 'var(--bg-base)',
      borderColor: on ? __ds_scope.mixc(tone + '-500', 50) : 'var(--border)',
      color: `var(--${tone}-400)`,
      transition: 'background-color 150ms, border-color 150ms'
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: indeterminate ? 'Minus' : 'Check',
    size: 11,
    strokeWidth: 3
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/FilterTabs.jsx
try { (() => {
/** Inline filter tabs with counts. variant "text" (To-Do / Content / Memory) or "chip" (Inventory category pills). */
function FilterTabs({
  items = [],
  value,
  onChange,
  variant = 'text',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: variant === 'chip' ? 6 : 4,
      ...style
    }
  }, items.map(it => {
    const a = it.id === value;
    const base = variant === 'chip' ? {
      padding: '5px 10px',
      borderRadius: 9999,
      border: '1px solid',
      fontSize: 12,
      background: a ? 'color-mix(in srgb, var(--blue-500) 15%, transparent)' : 'var(--bg-card)',
      borderColor: a ? 'color-mix(in srgb, var(--blue-500) 40%, transparent)' : 'var(--border)',
      color: a ? 'var(--blue-400)' : 'var(--text-muted)'
    } : {
      padding: '5px 12px',
      borderRadius: 6,
      border: '1px solid transparent',
      fontSize: 14,
      background: a ? 'var(--bg-card-hover)' : 'transparent',
      color: a ? 'var(--text-primary)' : 'var(--text-muted)',
      fontWeight: a ? 500 : 400
    };
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => onChange && onChange(it.id),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        fontFamily: 'var(--font-sans)',
        transition: 'background-color 150ms,color 150ms',
        ...base
      }
    }, it.icon, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        color: a && variant === 'text' ? 'var(--text-secondary)' : 'var(--text-muted)',
        opacity: a ? 1 : 0.7,
        fontVariantNumeric: 'tabular-nums',
        fontSize: '0.9em'
      }
    }, it.count));
  }));
}
Object.assign(__ds_scope, { FilterTabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FilterTabs.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  value,
  onChange,
  placeholder,
  icon = null,
  size = 'md',
  style,
  inputStyle
}) {
  const [f, setF] = React.useState(false);
  const p = size === 'lg' ? '11px 16px' : size === 'sm' ? '6px 12px' : '8px 12px';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: p,
      borderRadius: 8,
      border: '1px solid',
      borderColor: f ? 'color-mix(in srgb, var(--blue-500) 60%, transparent)' : 'var(--border)',
      background: 'var(--bg-base)',
      transition: 'border-color 150ms',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      display: 'flex'
    }
  }, typeof icon === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }) : icon), /*#__PURE__*/React.createElement("input", {
    value: value,
    onChange: e => onChange && onChange(e.target.value),
    placeholder: placeholder,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 0,
      outline: 0,
      fontSize: size === 'lg' ? 16 : size === 'sm' ? 12 : 14,
      color: 'var(--text-primary)',
      ...inputStyle
    }
  }));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  value,
  options = [],
  onChange,
  size = 'md',
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      flexShrink: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: e => onChange && onChange(e.target.value),
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      background: 'var(--bg-base)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      color: 'var(--text-primary)',
      fontSize: size === 'sm' ? 12 : 14,
      padding: size === 'sm' ? '5px 28px 5px 10px' : '9px 34px 9px 14px',
      cursor: 'pointer',
      outline: 0
    }
  }, options.map(o => {
    const v = typeof o === 'string' ? o : o.value;
    const l = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: size === 'sm' ? 8 : 12,
      pointerEvents: 'none',
      color: 'var(--text-secondary)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ChevronDown",
    size: size === 'sm' ? 12 : 14
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/** Toggle switch. On = tinted track with a glowing -400 knob. Optional label + description. */
function Switch({
  checked = false,
  onChange,
  label,
  description,
  tone = 'green',
  size = 'md',
  disabled = false,
  style
}) {
  const W = size === 'sm' ? 26 : 32,
    H = size === 'sm' ? 16 : 18,
    K = H - 6;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: description ? 'flex-start' : 'center',
      gap: 10,
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? .4 : 1,
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => onChange && onChange(!checked),
    style: {
      position: 'relative',
      width: W,
      height: H,
      flexShrink: 0,
      padding: 0,
      marginTop: description ? 1 : 0,
      borderRadius: 9999,
      border: '1px solid',
      cursor: 'inherit',
      background: checked ? __ds_scope.mixc(tone + '-500', 22) : 'var(--bg-card-hover)',
      borderColor: checked ? __ds_scope.mixc(tone + '-500', 50) : 'var(--border)',
      transition: 'background-color 150ms, border-color 150ms'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: 2,
      width: K,
      height: K,
      borderRadius: 9999,
      background: checked ? `var(--${tone}-400)` : 'var(--zinc-500)',
      boxShadow: checked ? `0 0 8px ${__ds_scope.mixc(tone + '-400', 60)}` : 'none',
      transform: `translateX(${checked ? W - K - 6 : 0}px)`,
      transition: 'transform 220ms var(--ease-out-expo), background-color 150ms'
    }
  })), (label || description) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--text-primary)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      lineHeight: 1.5
    }
  }, description)));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Tabs.jsx
try { (() => {
/** Underline tabs with a glowing indicator that slides between tabs. tabs: string[] or {id,label,icon,count}. */
function Tabs({
  tabs = [],
  value,
  onChange,
  tone = 'blue',
  size = 'md',
  style
}) {
  const refs = React.useRef({});
  const [ind, setInd] = React.useState({
    left: 0,
    width: 0
  });
  const [hv, setHv] = React.useState(null);
  const list = tabs.map(t => typeof t === 'string' ? {
    id: t,
    label: t
  } : t);
  const cur = value ?? list[0]?.id;
  React.useLayoutEffect(() => {
    const el = refs.current[cur];
    if (el) setInd({
      left: el.offsetLeft,
      width: el.offsetWidth
    });
  }, [cur, list.length]);
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      position: 'relative',
      display: 'flex',
      gap: 2,
      overflowX: 'auto',
      boxShadow: 'inset 0 -1px 0 var(--border)',
      ...style
    }
  }, list.map(t => {
    const a = t.id === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      ref: el => {
        refs.current[t.id] = el;
      },
      role: "tab",
      "aria-selected": a,
      onClick: () => onChange && onChange(t.id),
      onMouseEnter: () => setHv(t.id),
      onMouseLeave: () => setHv(null),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: size === 'sm' ? '7px 10px' : '10px 12px',
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        fontSize: size === 'sm' ? 12 : 13,
        fontWeight: a ? 500 : 400,
        color: a || hv === t.id ? 'var(--text-primary)' : 'var(--text-secondary)',
        transition: 'color 150ms'
      }
    }, t.icon && (typeof t.icon === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon,
      size: 14
    }) : t.icon), t.label, t.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        lineHeight: '14px',
        padding: '0 5px',
        borderRadius: 9999,
        background: a ? `color-mix(in srgb, var(--${tone}-500) 15%, transparent)` : 'var(--bg-card-hover)',
        color: a ? `var(--${tone}-400)` : 'var(--text-secondary)'
      }
    }, t.count));
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: ind.left,
      width: ind.width,
      height: 2,
      borderRadius: 2,
      background: `var(--${tone}-400)`,
      boxShadow: `0 0 8px color-mix(in srgb, var(--${tone}-400) 60%, transparent)`,
      transition: 'left .28s var(--ease-out-expo), width .28s var(--ease-out-expo)'
    }
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/forms/ToggleGroup.jsx
try { (() => {
/** Compact segmented switch — agent source picker (OpenClaw / Hermes). */
function ToggleGroup({
  options = [],
  value,
  onChange,
  tone = 'violet',
  size = 'sm',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: 2,
      borderRadius: 8,
      border: `1px solid color-mix(in srgb, var(--${tone}-900) 40%, transparent)`,
      background: `color-mix(in srgb, var(--${tone}-950) 20%, transparent)`,
      ...style
    }
  }, options.map(o => {
    const a = o === value;
    return /*#__PURE__*/React.createElement("button", {
      key: o,
      onClick: () => onChange && onChange(o),
      style: {
        border: 0,
        cursor: 'pointer',
        borderRadius: 6,
        padding: size === 'md' ? '6px 14px' : '3px 9px',
        fontSize: size === 'md' ? 14 : 11,
        fontWeight: a ? 600 : 400,
        fontFamily: 'var(--font-sans)',
        background: a ? `color-mix(in srgb, var(--${tone}-500) 25%, transparent)` : 'transparent',
        color: a ? `var(--${tone}-100)` : `color-mix(in srgb, var(--${tone}-400) 60%, transparent)`
      }
    }, o);
  }));
}
Object.assign(__ds_scope, { ToggleGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ToggleGroup.jsx", error: String((e && e.message) || e) }); }

// components/motion/ActivityFeed.jsx
try { (() => {
/** Live log feed. Newest first; each new row rises in. Pass items with a stable id. */
function ActivityFeed({
  items = [],
  max = 8,
  timeWidth = 56,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
      ...style
    }
  }, items.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 0',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "No activity yet"), items.slice(0, max).map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.id ?? i,
    style: {
      display: 'grid',
      gridTemplateColumns: `${timeWidth}px auto minmax(0,1fr)`,
      alignItems: 'center',
      gap: 10,
      padding: '7px 0',
      borderTop: i ? '1px solid var(--border-subtle)' : 'none',
      animation: 'rise-in var(--dur-rise) var(--ease-out-expo) both',
      opacity: Math.max(.6, 1 - i * .06),
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      color: 'var(--text-muted)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, it.time), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: it.tone || 'zinc'
  }, it.source), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, it.text))));
}
Object.assign(__ds_scope, { ActivityFeed });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/ActivityFeed.jsx", error: String((e && e.message) || e) }); }

// components/motion/ProgressBar.jsx
try { (() => {
/** Thin progress bar with a glowing fill that eases in. indeterminate = sweeping segment. */
function ProgressBar({
  value = 0,
  max = 100,
  tone = 'blue',
  indeterminate = false,
  label,
  showValue = false,
  size = 'sm',
  style
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  const h = size === 'md' ? 6 : 4;
  const c = `var(--${tone}-400)`;
  const [on] = __ds_scope.useEntered('pb');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 0,
      ...style
    }
  }, (label || showValue) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary)',
      flex: 1,
      minWidth: 0
    }
  }, label), showValue && !indeterminate && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: c,
      fontVariantNumeric: 'tabular-nums'
    }
  }, Math.round(pct), "%")), /*#__PURE__*/React.createElement("div", {
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": indeterminate ? undefined : Math.round(pct),
    style: {
      position: 'relative',
      height: h,
      borderRadius: 9999,
      background: 'var(--bg-card-hover)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      borderRadius: 9999,
      background: c,
      boxShadow: `0 0 10px ${__ds_scope.mixc(tone + '-400', 55)}`,
      width: indeterminate ? '38%' : `${on ? pct : 0}%`,
      transition: 'width .7s var(--ease-out-expo)',
      animation: indeterminate ? 'progress-indet 1.5s var(--ease-out-expo) infinite' : 'none'
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/motion/PulseGraph.jsx
try { (() => {
const DEF_NODES = [{
  id: 'core',
  label: 'Core',
  x: 50,
  y: 50,
  tone: 'violet',
  r: 8
}, {
  id: 'tasks',
  label: 'Tasks',
  x: 50,
  y: 12,
  tone: 'green'
}, {
  id: 'oc',
  label: 'OpenClaw',
  x: 16,
  y: 26,
  tone: 'amber'
}, {
  id: 'hm',
  label: 'Hermes',
  x: 84,
  y: 26,
  tone: 'blue'
}, {
  id: 'cl',
  label: 'Claude',
  x: 82,
  y: 78,
  tone: 'violet'
}, {
  id: 'mem',
  label: 'Memory',
  x: 18,
  y: 78,
  tone: 'teal'
}, {
  id: 'inv',
  label: 'Inventory',
  x: 50,
  y: 90,
  tone: 'zinc',
  active: false
}];
const DEF_EDGES = [['core', 'tasks'], ['oc', 'core'], ['hm', 'core'], ['core', 'cl'], ['mem', 'core'], ['oc', 'tasks'], ['hm', 'cl'], ['core', 'inv']];
/** Node/network graph: pulsing halos on active nodes, packets travelling along edges. x/y are 0–100 percentages. */
function PulseGraph({
  nodes = DEF_NODES,
  edges = DEF_EDGES,
  height = 240,
  speed = 2.2,
  showLabels = true,
  style
}) {
  const [ref, w] = __ds_scope.useWidth(480);
  const rm = __ds_scope.useReducedMotion();
  const by = {};
  nodes.forEach(n => {
    by[n.id] = n;
  });
  const pad = 18;
  const P = n => [pad + n.x / 100 * (w - 2 * pad), pad + n.y / 100 * (height - 2 * pad - (showLabels ? 12 : 0))];
  const tc = n => n.active === false ? 'zinc' : n.tone || 'blue';
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      width: '100%',
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: height,
    style: {
      display: 'block',
      overflow: 'visible'
    }
  }, edges.map(([a, b], i) => {
    const A = by[a],
      B = by[b];
    if (!A || !B) return null;
    const [x1, y1] = P(A),
      [x2, y2] = P(B);
    const live = A.active !== false && B.active !== false;
    const t = tc(A);
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("line", {
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      strokeWidth: "1",
      strokeDasharray: live ? 'none' : '3 4',
      style: {
        stroke: 'var(--border)'
      }
    }), live && !rm && /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      r: "5",
      style: {
        fill: `var(--${t}-500)`,
        opacity: .22
      }
    }, React.createElement('animateMotion', {
      dur: `${speed + i % 3 * 0.5}s`,
      begin: `${i * 0.37 % speed}s`,
      repeatCount: 'indefinite',
      path: `M${x1} ${y1} L${x2} ${y2}`
    })), /*#__PURE__*/React.createElement("circle", {
      r: "2",
      style: {
        fill: `var(--${t}-400)`
      }
    }, React.createElement('animateMotion', {
      dur: `${speed + i % 3 * 0.5}s`,
      begin: `${i * 0.37 % speed}s`,
      repeatCount: 'indefinite',
      path: `M${x1} ${y1} L${x2} ${y2}`
    }))));
  }), nodes.map((n, i) => {
    const [x, y] = P(n);
    const r = n.r || 5;
    const t = tc(n);
    const on = n.active !== false;
    return /*#__PURE__*/React.createElement("g", {
      key: n.id
    }, on && /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: r * 2,
      style: {
        fill: `var(--${t}-500)`,
        opacity: .18,
        transformBox: 'fill-box',
        transformOrigin: 'center',
        animation: rm ? 'none' : `node-pulse 2.8s ease-in-out ${i * 0.35}s infinite`
      }
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: r,
      strokeWidth: "1.5",
      style: {
        fill: 'var(--bg-card)',
        stroke: on ? `var(--${t}-400)` : 'var(--zinc-700)'
      }
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: r * 0.42,
      style: {
        fill: on ? `var(--${t}-400)` : 'var(--zinc-700)'
      }
    }), showLabels && /*#__PURE__*/React.createElement("text", {
      x: x,
      y: y + r + 13,
      textAnchor: "middle",
      style: {
        fill: on ? 'var(--text-secondary)' : 'var(--text-muted)',
        fontSize: 10.5,
        fontFamily: 'var(--font-sans)'
      }
    }, n.label));
  })));
}
Object.assign(__ds_scope, { PulseGraph });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/PulseGraph.jsx", error: String((e && e.message) || e) }); }

// components/motion/Spinner.jsx
try { (() => {
/** Ring spinner: muted track with a bright arc. */
function Spinner({
  size = 14,
  tone = null,
  strokeWidth = 2.4,
  style
}) {
  const c = tone ? `var(--${tone}-400)` : 'var(--text-secondary)';
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    role: "status",
    "aria-label": "Loading",
    style: {
      flexShrink: 0,
      display: 'block',
      animation: 'mc-spin .8s linear infinite',
      ...style
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    fill: "none",
    strokeWidth: strokeWidth,
    style: {
      stroke: 'var(--border)'
    }
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 0 0-9-9",
    fill: "none",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    style: {
      stroke: c
    }
  }));
}
Object.assign(__ds_scope, { Spinner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/Spinner.jsx", error: String((e && e.message) || e) }); }

// components/motion/StatusOrb.jsx
try { (() => {
/** Breathing status orb: solid glowing dot with an expanding ring. Use for live/online/degraded/offline. */
function StatusOrb({
  tone = 'green',
  size = 10,
  pulse = true,
  label,
  style
}) {
  const c = `var(--${tone}-400)`;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 12,
      color: 'var(--text-secondary)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flexShrink: 0
    }
  }, pulse && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      background: c,
      animation: 'orb-ring 2.4s var(--ease-out-expo) infinite'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      background: c,
      boxShadow: `0 0 ${Math.round(size * 1.2)}px color-mix(in srgb, ${c} 55%, transparent)`,
      animation: pulse ? 'orb-breathe 3s ease-in-out infinite' : 'none'
    }
  })), label);
}
Object.assign(__ds_scope, { StatusOrb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/StatusOrb.jsx", error: String((e && e.message) || e) }); }

// components/motion/StreamingText.jsx
try { (() => {
/** Streams text in chunk-by-chunk like model output, with a block caret. Restarts when text changes. */
function StreamingText({
  text = '',
  speed = 28,
  startDelay = 0,
  caret = true,
  tone = 'violet',
  onDone,
  style
}) {
  const rm = __ds_scope.useReducedMotion();
  const [n, setN] = React.useState(rm ? text.length : 0);
  React.useEffect(() => {
    if (rm) {
      setN(text.length);
      onDone && onDone();
      return;
    }
    setN(0);
    let i = 0,
      t;
    const step = () => {
      i += 1 + Math.floor(Math.random() * 3);
      setN(Math.min(i, text.length));
      if (i < text.length) t = setTimeout(step, speed * (0.5 + Math.random()));else onDone && onDone();
    };
    t = setTimeout(step, startDelay);
    return () => clearTimeout(t);
  }, [text, rm]);
  const done = n >= text.length;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'pre-wrap',
      ...style
    }
  }, text.slice(0, n), caret && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-block',
      width: '0.5em',
      height: '1.05em',
      verticalAlign: '-0.15em',
      marginLeft: 2,
      borderRadius: 1,
      background: `var(--${tone}-400)`,
      opacity: .85,
      animation: done ? 'caret-blink 1s steps(1) infinite' : 'none'
    }
  }));
}
Object.assign(__ds_scope, { StreamingText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motion/StreamingText.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Drawer.jsx
try { (() => {
function CloseBtn({
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": "Close",
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      padding: 5,
      border: 0,
      borderRadius: 6,
      cursor: 'pointer',
      background: h ? 'var(--bg-card-hover)' : 'transparent',
      color: h ? 'var(--text-primary)' : 'var(--text-secondary)',
      transition: 'background-color 150ms, color 150ms'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "X",
    size: 15
  }));
}
/** Right-edge detail panel (the app's research/detail drawer). Slides in with drawer-in. */
function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 440,
  overlay = true,
  style
}) {
  React.useEffect(() => {
    if (!open) return;
    const f = e => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onMouseDown: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    },
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 55,
      background: overlay ? 'rgba(0,0,0,.4)' : 'transparent',
      pointerEvents: overlay ? 'auto' : 'none',
      animation: 'fade-in .16s ease both'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    role: "dialog",
    style: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      width: '100%',
      maxWidth: width,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg-surface)',
      borderLeft: '1px solid var(--border)',
      boxShadow: '-24px 0 48px -16px rgba(0,0,0,.5)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      pointerEvents: 'auto',
      animation: 'drawer-in var(--dur-drawer) var(--ease-out-expo) both',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8,
      padding: '14px 12px 14px 16px',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: '-.01em'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, subtitle)), /*#__PURE__*/React.createElement(CloseBtn, {
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: 16,
      fontSize: 13,
      lineHeight: 1.6,
      color: 'var(--text-secondary)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      padding: '12px 16px',
      borderTop: '1px solid var(--border)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Drawer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Drawer.jsx", error: String((e && e.message) || e) }); }

// components/overlays/DropdownMenu.jsx
try { (() => {
/** Click-to-open action menu. items: {label, icon, shortcut, tone, onSelect} · '-' divider · {heading}. */
function DropdownMenu({
  trigger,
  items = [],
  align = 'start',
  width = 200,
  defaultOpen = false,
  style
}) {
  const [o, setO] = React.useState(defaultOpen);
  const [hi, setHi] = React.useState(-1);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!o) return;
    const f = e => {
      if (ref.current && !ref.current.contains(e.target)) setO(false);
    };
    const k = e => {
      if (e.key === 'Escape') setO(false);
    };
    document.addEventListener('mousedown', f);
    window.addEventListener('keydown', k);
    return () => {
      document.removeEventListener('mousedown', f);
      window.removeEventListener('keydown', k);
    };
  }, [o]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => setO(v => !v),
    style: {
      display: 'inline-flex'
    }
  }, trigger), o && /*#__PURE__*/React.createElement("div", {
    role: "menu",
    style: {
      position: 'absolute',
      top: 'calc(100% + 4px)',
      [align === 'end' ? 'right' : 'left']: 0,
      zIndex: 65,
      minWidth: width,
      padding: 4,
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      boxShadow: '0 16px 32px -8px rgba(0,0,0,.6)',
      fontFamily: 'var(--font-sans)',
      animation: 'pop-in .16s var(--ease-out-expo) both'
    }
  }, items.map((it, i) => {
    if (it === '-') return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        height: 1,
        background: 'var(--border)',
        margin: '4px 0'
      }
    });
    if (it.heading) return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        padding: '6px 8px 4px',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '.05em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, it.heading);
    const a = hi === i;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      role: "menuitem",
      disabled: it.disabled,
      onMouseEnter: () => setHi(i),
      onMouseLeave: () => setHi(-1),
      onClick: () => {
        setO(false);
        it.onSelect && it.onSelect();
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        padding: '6px 8px',
        border: 0,
        borderRadius: 5,
        textAlign: 'left',
        fontSize: 13,
        cursor: it.disabled ? 'default' : 'pointer',
        opacity: it.disabled ? .4 : 1,
        background: a && !it.disabled ? it.tone ? __ds_scope.mixc(it.tone + '-950', 60) : 'var(--bg-card-hover)' : 'transparent',
        color: it.tone ? `var(--${it.tone}-400)` : a ? 'var(--text-primary)' : 'var(--text-secondary)',
        transition: 'background-color 120ms, color 120ms'
      }
    }, it.icon && (typeof it.icon === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 14
    }) : it.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, it.label), it.shortcut && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        color: 'var(--text-muted)'
      }
    }, it.shortcut));
  })));
}
Object.assign(__ds_scope, { DropdownMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/DropdownMenu.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Modal.jsx
try { (() => {
function useEsc(open, onClose) {
  React.useEffect(() => {
    if (!open) return;
    const f = e => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [open, onClose]);
}
function CloseBtn({
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": "Close",
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      padding: 5,
      border: 0,
      borderRadius: 6,
      cursor: 'pointer',
      background: h ? 'var(--bg-card-hover)' : 'transparent',
      color: h ? 'var(--text-primary)' : 'var(--text-secondary)',
      transition: 'background-color 150ms, color 150ms'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "X",
    size: 15
  }));
}
/** Centered dialog on a dimmed backdrop. Esc or backdrop click closes. Pops in. */
function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  width = 460,
  style
}) {
  useEsc(open, onClose);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onMouseDown: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    },
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60,
      background: 'rgba(0,0,0,.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      animation: 'fade-in .16s ease both'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    style: {
      width: '100%',
      maxWidth: width,
      maxHeight: 'calc(100vh - 40px)',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      boxShadow: '0 25px 50px -12px rgba(0,0,0,.6)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      animation: 'pop-in var(--dur-pop) var(--ease-out-expo) both',
      ...style
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '14px 12px 14px 16px',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: '-.01em'
    }
  }, title), /*#__PURE__*/React.createElement(CloseBtn, {
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      fontSize: 13,
      lineHeight: 1.6,
      color: 'var(--text-secondary)',
      overflow: 'auto'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      padding: '12px 16px',
      borderTop: '1px solid var(--border)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Modal.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Tooltip.jsx
try { (() => {
const P = {
  top: {
    bottom: 'calc(100% + 6px)',
    left: '50%',
    transform: 'translateX(-50%)'
  },
  bottom: {
    top: 'calc(100% + 6px)',
    left: '50%',
    transform: 'translateX(-50%)'
  },
  left: {
    right: 'calc(100% + 6px)',
    top: '50%',
    transform: 'translateY(-50%)'
  },
  right: {
    left: 'calc(100% + 6px)',
    top: '50%',
    transform: 'translateY(-50%)'
  }
};
/** Small hover/focus label. content can include a Kbd. */
function Tooltip({
  content,
  side = 'top',
  delay = 250,
  open: forced,
  children,
  style
}) {
  const [o, setO] = React.useState(false);
  const t = React.useRef();
  const show = () => {
    clearTimeout(t.current);
    t.current = setTimeout(() => setO(true), delay);
  };
  const hide = () => {
    clearTimeout(t.current);
    setO(false);
  };
  React.useEffect(() => () => clearTimeout(t.current), []);
  const vis = forced ?? o;
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    }
  }, children, vis && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      zIndex: 70,
      ...P[side],
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
      background: 'var(--bg-card-hover)',
      border: '1px solid var(--border)',
      borderRadius: 6,
      padding: '4px 8px',
      fontSize: 11,
      lineHeight: '16px',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      boxShadow: '0 8px 20px -6px rgba(0,0,0,.5)',
      animation: 'fade-in .12s ease both'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Tooltip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/InventoryView.jsx
try { (() => {
(() => {
  const {
    Icon,
    Badge,
    Button,
    Input,
    Select,
    FilterTabs,
    StatCard
  } = window.MissionControl_230c38;
  const CATS = [['Battery', '🔋', 'green', 1], ['Breakout', '🔧', 'yellow', 3], ['Cable', '🔗', 'zinc', 3], ['Camera', '📷', 'rose', 3], ['Component', '🧩', 'emerald', 1], ['Laptop', '💻', 'blue', 1], ['Microcontroller', '🌡️', 'orange', 5], ['SBC', '🍓', 'red', 1], ['Storage', '💾', 'violet', 1], ['Tablet', '📱', 'sky', 2]];
  function Group({
    name,
    emoji,
    tone,
    count,
    open,
    onToggle
  }) {
    const tz = tone === 'zinc';
    const c = tz ? 'var(--text-primary)' : `var(--${tone}-400)`;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: 8,
        overflow: 'hidden',
        border: '1px solid ' + (tz ? 'var(--border)' : `color-mix(in srgb, var(--${tone}-900) 30%, transparent)`),
        background: tz ? 'var(--bg-base)' : `color-mix(in srgb, var(--${tone}-950) 15%, var(--bg-base))`
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: onToggle,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '12px 16px',
        background: 'transparent',
        border: 0,
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12
      }
    }, emoji), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '.02em',
        color: c
      }
    }, name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: c,
        opacity: .6
      }
    }, "(", count, ")"), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        color: c,
        display: 'flex'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: open ? 'ChevronDown' : 'ChevronRight',
      size: 14
    }))), open && name === 'Battery' && /*#__PURE__*/React.createElement("div", {
      className: "animate-rise-in",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '14px 16px',
        background: 'var(--bg-card)',
        borderTop: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 20
      }
    }, "\uD83D\uDD0B"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 14,
        fontWeight: 500
      }
    }, "18650 Li-ion cells ", /*#__PURE__*/React.createElement(Icon, {
      name: "Sparkles",
      size: 12,
      color: "var(--violet-400)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-muted)',
        marginTop: 3,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, "Battery \xB7 Various (Panasonic, Samsung SDI, LG Energy Solution, Sony/Murata, Molicel, etc.) 18650 \xB7 Battery case")), /*#__PURE__*/React.createElement(Badge, {
      tone: "orange",
      size: "md"
    }, "Partial"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        width: 50,
        textAlign: 'right'
      }
    }, "\xD712"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        color: 'var(--text-muted)',
        width: 50,
        textAlign: 'right'
      }
    }, "$60")));
  }
  function InventoryView() {
    const [cat, setCat] = React.useState('all');
    const [open, setOpen] = React.useState({
      Battery: true
    });
    const cats = cat === 'all' ? CATS : CATS.filter(c => c[0] === cat);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        overflowY: 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '20px 28px',
        borderBottom: '1px solid var(--border)',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: '-.025em'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Boxes",
      size: 17,
      color: "var(--text-secondary)"
    }), "Inventory"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-secondary)',
        marginTop: 4
      }
    }, "21 items \xB7 644 units \xB7 ~$1,112 est. value")), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        fontSize: 11,
        color: 'var(--text-muted)',
        marginRight: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Clock",
      size: 11
    }), "Synced just now"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "RefreshCw",
        size: 13
      })
    }, "Sync"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "ai",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Bot",
        size: 14
      })
    }, "Research All (18)"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "ai",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Sparkles",
        size: 14
      })
    }, "Build Ideas"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "ListPlus",
        size: 14
      })
    }, "Bulk add"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "primary",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 14
      })
    }, "Add item")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '24px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(StatCard, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Hash",
        size: 13
      }),
      label: "Items",
      value: "21"
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Layers",
        size: 13
      }),
      label: "Total units",
      value: "644"
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "DollarSign",
        size: 13
      }),
      label: "Est. value",
      value: "$1,112",
      tone: "green"
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Boxes",
        size: 13
      }),
      label: "Categories",
      value: "10"
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Sparkles",
        size: 13
      }),
      label: "Working",
      value: "5",
      tone: "green"
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Zap",
        size: 13
      }),
      label: "In operation",
      value: "0"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '11px 16px',
        borderRadius: 8,
        border: '1px solid color-mix(in srgb, var(--violet-900) 40%, transparent)',
        background: 'color-mix(in srgb, var(--violet-950) 25%, var(--bg-base))',
        fontSize: 13,
        color: 'var(--violet-200)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Bot",
      size: 14,
      color: "var(--violet-400)"
    }), "Let an agent fill this in", /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontSize: 10,
        color: 'var(--text-muted)'
      }
    }, "how")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Input, {
      style: {
        flex: 1
      },
      icon: "Search",
      placeholder: "Search items, specs, tags..."
    }), /*#__PURE__*/React.createElement(Select, {
      value: "All conditions",
      options: ['All conditions', 'Working', 'Partial', 'Broken']
    })), /*#__PURE__*/React.createElement(FilterTabs, {
      variant: "chip",
      value: cat,
      onChange: setCat,
      items: [{
        id: 'all',
        label: 'All'
      }, ...CATS.map(([n, e,, c]) => ({
        id: n,
        label: n,
        count: c,
        icon: /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 11
          }
        }, e)
      }))]
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, cats.map(([n, e, t, c]) => /*#__PURE__*/React.createElement(Group, {
      key: n,
      name: n,
      emoji: e,
      tone: t,
      count: c,
      open: !!open[n],
      onToggle: () => setOpen(o => ({
        ...o,
        [n]: !o[n]
      }))
    })))));
  }
  window.InventoryView = InventoryView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/InventoryView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Shell.jsx
try { (() => {
(() => {
  const {
    Icon,
    Kbd,
    CountBadge,
    Button
  } = window.MissionControl_230c38;
  const NAV = [{
    label: 'Work',
    items: [['home', 'Home', 'House'], ['todos', 'To-Do', 'ListTodo', 7], ['tobuy', 'To-Buy', 'ShoppingCart'], ['spend', 'Financials', 'Wallet'], ['chats', 'Chats', 'MessageSquare'], ['calendar', 'Calendar', 'Calendar']]
  }, {
    label: 'Knowledge',
    items: [['docs', 'Docs', 'BookOpen'], ['links', 'Links', 'Link'], ['news', 'News', 'Newspaper'], ['memory', 'Memory', 'Brain']]
  }, {
    label: 'Build',
    items: [['projects', 'Projects', 'FolderKanban'], ['inventory', 'Inventory', 'Package'], ['ideas', 'Ideas', 'Lightbulb']]
  }, {
    label: 'AI Ops',
    items: [['activity', 'Activity', 'Activity'], ['usage', 'Usage', 'Radar'], ['bench', 'Benchmarks', 'FlaskConical'], ['evals', 'Evals', 'Target'], ['health', 'Health', 'HeartPulse']]
  }];
  function NavItem({
    id,
    label,
    icon,
    count,
    active,
    onClick
  }) {
    const [h, setH] = React.useState(false);
    return /*#__PURE__*/React.createElement("button", {
      onClick: onClick,
      onMouseEnter: () => setH(true),
      onMouseLeave: () => setH(false),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '5px 10px',
        minHeight: 30,
        borderRadius: 6,
        border: 0,
        cursor: 'pointer',
        textAlign: 'left',
        background: active ? 'var(--bg-card-hover)' : h ? 'var(--bg-card)' : 'transparent',
        color: active || h ? 'var(--text-primary)' : 'var(--text-secondary)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        color: active ? 'var(--text-primary)' : h ? 'var(--text-secondary)' : 'var(--text-muted)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 15
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 14,
        fontWeight: 500,
        lineHeight: 1
      }
    }, label), count ? /*#__PURE__*/React.createElement(CountBadge, {
      count: count
    }) : null, active && /*#__PURE__*/React.createElement(Icon, {
      name: "ChevronRight",
      size: 12,
      color: "var(--text-muted)"
    }));
  }
  function Sidebar({
    view,
    onNav
  }) {
    return /*#__PURE__*/React.createElement("aside", {
      style: {
        width: 200,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: 56,
        padding: '0 8px',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/icon.png",
      style: {
        width: 36,
        height: 36,
        objectFit: 'contain'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: '-.025em'
      }
    }, "Nexco"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-muted)'
      }
    }, "v0.17.0")), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-muted)',
        display: 'flex'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "ChevronLeft",
      size: 14
    }))), /*#__PURE__*/React.createElement("nav", {
      style: {
        flex: 1,
        overflowY: 'auto',
        padding: '6px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, NAV.map((s, i) => /*#__PURE__*/React.createElement("div", {
      key: s.label,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, i > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '4px 8px',
        borderTop: '1px solid var(--border)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        padding: '4px 8px 2px',
        fontSize: 10,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '.05em',
        color: 'var(--text-muted)'
      }
    }, s.label), s.items.map(([id, l, ic, c]) => /*#__PURE__*/React.createElement(NavItem, {
      key: id,
      id: id,
      label: l,
      icon: ic,
      count: c,
      active: view === id,
      onClick: () => onNav(id)
    }))))), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: '1px solid var(--border)',
        padding: 6
      }
    }, /*#__PURE__*/React.createElement(NavItem, {
      label: "Settings",
      icon: "Settings"
    })));
  }
  function TopBar({
    title
  }) {
    return /*#__PURE__*/React.createElement("header", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 48,
        padding: '0 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 600
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 6,
        padding: '7px 8px',
        borderRadius: 6,
        border: '1px solid color-mix(in srgb, var(--red-900) 40%, transparent)',
        background: 'color-mix(in srgb, var(--red-950) 20%, transparent)'
      }
    }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        width: 8,
        height: 8,
        borderRadius: 9,
        background: 'var(--red-500)'
      }
    }))), /*#__PURE__*/React.createElement(Button, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 13
      }),
      trailing: /*#__PURE__*/React.createElement(Kbd, null, "^T")
    }, "To-do"), /*#__PURE__*/React.createElement(Button, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Search",
        size: 13
      }),
      trailing: /*#__PURE__*/React.createElement(Kbd, null, "\u2318K")
    }, "Search"), /*#__PURE__*/React.createElement(Button, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Pause",
        size: 13
      })
    }, "Pause")));
  }
  function HubTabs({
    tabs,
    value,
    onChange
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4,
        padding: '0 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-base)'
      }
    }, tabs.map(([id, l, ic]) => {
      const a = id === value;
      return /*#__PURE__*/React.createElement("button", {
        key: id,
        onClick: () => onChange(id),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          padding: '11px 14px',
          border: 0,
          borderBottom: '2px solid ' + (a ? 'var(--text-primary)' : 'transparent'),
          marginBottom: -1,
          background: 'transparent',
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: a ? 600 : 400,
          color: a ? 'var(--text-primary)' : 'var(--text-muted)'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: ic,
        size: 14
      }), l);
    }));
  }
  Object.assign(window, {
    Sidebar,
    TopBar,
    HubTabs
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/TasksView.jsx
try { (() => {
(() => {
  const {
    Icon,
    Badge,
    Button,
    Tag,
    CountBadge,
    LiveBadge
  } = window.MissionControl_230c38;
  const PRI = {
    urgent: ['red', 'Urgent'],
    high: ['amber', 'High'],
    medium: ['blue', 'Medium']
  };
  const COLS = [{
    id: 'active',
    label: 'Active Missions',
    tone: 'blue',
    live: true
  }, {
    id: 'queue',
    label: 'Queue',
    tone: null
  }, {
    id: 'blocked',
    label: 'Blocked',
    tone: 'red'
  }, {
    id: 'done',
    label: 'Completed',
    tone: 'green'
  }];
  const TASKS = [{
    id: 1,
    col: 'active',
    p: 'high',
    t: 'Review and merge pipeline route PR',
    d: 'Check the new pipeline stages logic and confirm token aggregation is correct.',
    tags: ['backend', 'review'],
    agent: 'Claude',
    proj: 'Mission Control'
  }, {
    id: 2,
    col: 'active',
    p: 'medium',
    t: 'Add dark mode support to Office view',
    d: 'Ensure all integration cards respect the dark theme CSS variables.',
    tags: ['frontend', 'ui'],
    agent: 'Claude',
    proj: 'Mission Control'
  }, {
    id: 3,
    col: 'queue',
    p: 'urgent',
    t: 'Call House Realtor',
    d: 'Call about potential house buying venture, contacts provided by renting realtor.',
    tags: ['house', 'realtor', 'lease up', 'phone call', 'move', 'house hunt', 'buy']
  }, {
    id: 4,
    col: 'queue',
    p: 'medium',
    t: 'Install CLI-Anything',
    d: 'Install CLI-Anything across A.I platforms.',
    tags: ['github', 'repo', 'install', 'skill']
  }, {
    id: 5,
    col: 'blocked',
    p: 'urgent',
    t: 'Google OAuth refresh token expired',
    d: 'Token stored in .env has expired. Need to re-authorise via /api/auth/google.',
    tags: ['auth', 'bug'],
    proj: 'Mission Control'
  }];
  function TaskCard({
    t,
    onMove
  }) {
    const [h, setH] = React.useState(false);
    const blocked = t.col === 'blocked';
    return /*#__PURE__*/React.createElement("div", {
      onMouseEnter: () => setH(true),
      onMouseLeave: () => setH(false),
      style: {
        background: h ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: '1px solid ' + (blocked ? 'color-mix(in srgb, var(--red-900) 30%, transparent)' : 'var(--border)'),
        borderRadius: 8,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        opacity: blocked ? .8 : 1,
        transition: 'background-color 150ms'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
      tone: PRI[t.p][0],
      dot: true,
      weight: 600
    }, PRI[t.p][1])), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        display: 'flex',
        gap: 6,
        alignItems: 'center',
        color: blocked ? 'var(--text-secondary)' : 'var(--text-primary)'
      }
    }, blocked && /*#__PURE__*/React.createElement(Icon, {
      name: "AlertCircle",
      size: 14,
      color: "var(--red-400)"
    }), t.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        lineHeight: 1.6,
        color: 'var(--text-muted)'
      }
    }, t.d), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6
      }
    }, t.tags.map(x => /*#__PURE__*/React.createElement(Tag, {
      key: x
    }, x))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12,
        color: 'var(--text-muted)',
        marginTop: 2
      }
    }, t.agent ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 16,
        height: 16,
        borderRadius: 99,
        background: 'linear-gradient(135deg,var(--violet-500),var(--blue-500))',
        color: '#fff',
        fontSize: 10,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, "C"), t.agent) : /*#__PURE__*/React.createElement("i", null, "Unassigned"), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto'
      }
    }, t.proj)), h && t.col !== 'done' && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        fontSize: 10
      }
    }, t.col !== 'active' && /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => {
        e.preventDefault();
        onMove(t.id, 'active');
      }
    }, "Start"), /*#__PURE__*/React.createElement("a", {
      href: "#",
      style: {
        color: 'var(--green-400)'
      },
      onClick: e => {
        e.preventDefault();
        onMove(t.id, 'done');
      }
    }, "Complete"), t.col !== 'blocked' && /*#__PURE__*/React.createElement("a", {
      href: "#",
      style: {
        color: 'var(--red-400)'
      },
      onClick: e => {
        e.preventDefault();
        onMove(t.id, 'blocked');
      }
    }, "Block")));
  }
  function TasksView() {
    const [tasks, setTasks] = React.useState(TASKS);
    const move = (id, col) => setTasks(xs => xs.map(x => x.id === id ? {
      ...x,
      col
    } : x));
    const n = c => tasks.filter(t => t.col === c).length;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        padding: '20px 28px',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: '-.025em'
      }
    }, "Tasks"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-secondary)',
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--blue-400)'
      }
    }, n('active'), " active"), " \xB7 ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--red-400)'
      }
    }, n('blocked'), " blocked"), " \xB7 ", n('queue'), " queued \xB7 ", n('done'), " done")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "ghost",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "ChevronDown",
        size: 14
      })
    }, "Hide completed"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 14
      })
    }, "New Task"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        padding: '20px 28px',
        alignItems: 'flex-start'
      }
    }, COLS.map(c => /*#__PURE__*/React.createElement("div", {
      key: c.id,
      style: {
        flex: 1,
        minWidth: 240,
        borderRadius: 12,
        border: '1px solid ' + (c.tone ? `color-mix(in srgb, var(--${c.tone}-900) 40%, transparent)` : 'var(--border)'),
        background: 'color-mix(in srgb, var(--bg-surface) 40%, transparent)',
        minHeight: 420
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '14px 18px',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        color: c.tone ? `var(--${c.tone}-400)` : 'var(--text-muted)'
      }
    }, c.label), /*#__PURE__*/React.createElement(CountBadge, {
      count: n(c.id),
      tone: "neutral"
    }), c.live && /*#__PURE__*/React.createElement(LiveBadge, {
      style: {
        marginLeft: 'auto'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, tasks.filter(t => t.col === c.id).map(t => /*#__PURE__*/React.createElement(TaskCard, {
      key: t.id,
      t: t,
      onMove: move
    })), n(c.id) === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center',
        fontSize: 11,
        color: 'var(--text-muted)',
        padding: '50px 0'
      }
    }, "No tasks"))))));
  }
  window.TasksView = TasksView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/TasksView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/TodoView.jsx
try { (() => {
(() => {
  const {
    Icon,
    Badge,
    Button,
    Input,
    Select,
    FilterTabs,
    ToggleGroup
  } = window.MissionControl_230c38;
  const SEV = {
    critical: ['red', 'Critical'],
    high: ['orange', 'High'],
    medium: ['amber', 'Medium'],
    low: ['zinc', 'Low']
  };
  const TODOS = [{
    id: 1,
    t: 'Replaced expired drivers license',
    s: 'critical',
    r: true,
    ago: '5d ago'
  }, {
    id: 2,
    t: 'Jeep Compass Oil Change',
    s: 'critical',
    r: true,
    ago: '4d ago'
  }, {
    id: 3,
    t: 'Decide what stays and what goes for the house move',
    s: 'high',
    r: true,
    ago: '2d ago',
    research: {
      summary: 'Sorting possessions before a move reduces packing time, lowers transportation costs, and ensures a cleaner start in your new home. By applying structured decision rules like the 4-box method and leveraging local Bentonville donation and hauling services, you can rapidly offload unwanted items without getting bogged down.',
      steps: ['Tackle one room at a time using the 4-box method: Keep, Sell, Donate, and Trash.', 'Apply the 6-Month Rule to clothing and miscellaneous items: if it hasn\'t been used in six months, let it go.', 'Measure bulky furniture against your new home\'s floor plan to immediately eliminate items that will not fit.', 'Take gently used clothing and furniture to local charities like Helping Hands or Habitat ReStore in Bentonville.', 'Book a local junk hauler to do a final sweep of any broken or un-donatable debris before moving day.'],
      links: ['Helping Hands Thrift Store (Bentonville)', 'Habitat For Humanity Northwest Arkansas ReStore', 'WeCycle Junk Removal (Bentonville)', 'Junk King Northwest Arkansas'],
      facts: [['Sorting_Framework', '4-Box Method (Keep, Sell, Donate, Trash)'], ['Decision_Rule', '6-Month Rule (Discard if unused for 6 months)'], ['Habitat_ReStore_Location', '1212 N Walton Blvd, Bentonville'], ['Junk_Removal_Cost', '$100 - $600 depending on volume']]
    }
  }, {
    id: 4,
    t: 'Prepare outstanding debt notices',
    s: 'medium',
    r: false,
    ago: '3d ago'
  }, {
    id: 5,
    t: 'Find a soccer club in/near Bentonville that exceeds BPR Soccer in scope.',
    s: 'medium',
    r: true,
    ago: '3d ago',
    research: {
      summary: 'Sporting Arkansas and Prodigy FC are the top competitive soccer clubs located directly in Bentonville that offer advanced academy pathways exceeding the recreational scope of Bentonville Parks & Recreation (BPR). For a player born in 2018, the appropriate transition is to a U9 Academy program.',
      steps: ['Register Miles for Sporting Arkansas Academy evaluations, which are free to attend and cover 2016-2019 birth years.', 'Review Prodigy FC\'s competitive program as a strong, locally-based alternative in Bentonville.', 'Look into Arkansas Comets FC in nearby Springdale.', 'Email the club directors to confirm practice locations, travel commitments, and season deadlines before committing.'],
      links: ['Sporting Arkansas - Tryouts & Evaluations', 'Prodigy FC - Competitive Programs', 'Arkansas Comets FC - Springdale'],
      facts: [['Target Age Group', 'U9 Academy (for 2018 birth year)'], ['Sporting AR Evaluations', 'Free to attend'], ['Prodigy FC Status', 'Local Bentonville nonprofit competitive club']]
    }
  }, {
    id: 6,
    t: 'Setup divorce recovery plan',
    s: 'medium',
    r: true,
    ago: '1d ago'
  }, {
    id: 7,
    t: 'Fix Jeep Radio Display (rear camera related)',
    s: 'low',
    r: false,
    ago: '6h ago'
  }];
  function Check({
    done,
    onClick,
    size = 18
  }) {
    return /*#__PURE__*/React.createElement("button", {
      onClick: onClick,
      style: {
        width: size,
        height: size,
        borderRadius: 99,
        border: '1.5px solid ' + (done ? 'var(--emerald-400)' : 'var(--text-muted)'),
        background: done ? 'color-mix(in srgb, var(--emerald-500) 20%, transparent)' : 'transparent',
        cursor: 'pointer',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--emerald-400)'
      }
    }, done && /*#__PURE__*/React.createElement(Icon, {
      name: "Check",
      size: 11
    }));
  }
  const lbl = {
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '.05em',
    color: 'var(--text-muted)',
    margin: '14px 0 6px'
  };
  function Research({
    r
  }) {
    const [src, setSrc] = React.useState('OpenClaw');
    return /*#__PURE__*/React.createElement("div", {
      className: "animate-rise-in",
      style: {
        borderRadius: 8,
        border: '1px solid color-mix(in srgb, var(--violet-900) 40%, transparent)',
        background: 'color-mix(in srgb, var(--violet-950) 25%, var(--bg-surface))',
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Sparkles",
      size: 15,
      color: "var(--violet-400)"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--violet-200)'
      }
    }, "Research"), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(ToggleGroup, {
      options: ['OpenClaw', 'Hermes'],
      value: src,
      onChange: setSrc
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--violet-400)',
        cursor: 'pointer'
      }
    }, "re-run"))), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        lineHeight: 1.75,
        color: 'var(--text-secondary)',
        marginTop: 12
      }
    }, r.summary), /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "Suggested steps"), /*#__PURE__*/React.createElement("ol", {
      style: {
        fontSize: 13,
        lineHeight: 1.55,
        color: 'var(--text-primary)',
        opacity: .85,
        listStyle: 'none'
      }
    }, r.steps.map((s, i) => /*#__PURE__*/React.createElement("li", {
      key: i
    }, i + 1, ". ", s))), /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "Links"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }
    }, r.links.map(l => /*#__PURE__*/React.createElement("a", {
      key: l,
      href: "#",
      onClick: e => e.preventDefault(),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 14,
        fontWeight: 500
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "ExternalLink",
      size: 13
    }), l))), /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "Key facts"), /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: 8,
        border: '1px solid var(--border)',
        overflow: 'hidden'
      }
    }, r.facts.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        display: 'grid',
        gridTemplateColumns: '150px 1fr',
        gap: 8,
        padding: '9px 14px',
        fontSize: 12,
        background: i % 2 ? 'var(--bg-base)' : 'var(--bg-surface)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-muted)',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-primary)',
        opacity: .85
      }
    }, v)))));
  }
  function Drawer({
    item,
    onClose,
    onToggle
  }) {
    return /*#__PURE__*/React.createElement("aside", {
      key: item.id,
      className: "animate-drawer-in",
      style: {
        flex: '0 1 440px',
        minWidth: 300,
        borderLeft: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
        padding: '20px 20px 16px',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(Check, {
      done: item.done,
      onClick: onToggle,
      size: 20
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontSize: 16,
        fontWeight: 600,
        lineHeight: 1.4,
        textDecoration: item.done ? 'line-through' : 'none'
      }
    }, item.t), /*#__PURE__*/React.createElement("button", {
      onClick: onClose,
      style: {
        background: 'none',
        border: 0,
        color: 'var(--text-muted)',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "X",
      size: 16
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: SEV[item.s][0],
      variant: "tint"
    }, SEV[item.s][1]), /*#__PURE__*/React.createElement(Badge, {
      tone: "zinc"
    }, "Short term"), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontSize: 11,
        color: 'var(--text-muted)'
      }
    }, item.ago)), item.research ? /*#__PURE__*/React.createElement(Research, {
      r: item.research
    }) : /*#__PURE__*/React.createElement(Button, {
      variant: "ai",
      size: "md",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Sparkles",
        size: 14
      }),
      style: {
        alignSelf: 'flex-start'
      }
    }, "Research with OpenClaw"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        paddingTop: 16,
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "ghost",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Pencil",
        size: 14
      })
    }, "Edit"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "danger",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Trash2",
        size: 14
      })
    }, "Delete"))));
  }
  function TodoView() {
    const [items, setItems] = React.useState(TODOS);
    const [sel, setSel] = React.useState(5);
    const [tab, setTab] = React.useState('open');
    const [q, setQ] = React.useState('');
    const [pri, setPri] = React.useState('Medium');
    const open = items.filter(i => !i.done);
    const shown = tab === 'done' ? items.filter(i => i.done) : open;
    const toggle = id => setItems(xs => xs.map(x => x.id === id ? {
      ...x,
      done: !x.done
    } : x));
    const add = () => {
      if (!q.trim()) return;
      const id = Date.now();
      setItems(xs => [{
        id,
        t: q.trim(),
        s: pri.toLowerCase(),
        r: false,
        ago: 'just now'
      }, ...xs]);
      setQ('');
      setSel(id);
    };
    const cur = items.find(i => i.id === sel);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flex: 1,
        minHeight: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        overflowX: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '20px 24px',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "ListTodo",
      size: 18,
      color: "var(--emerald-400)"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: '-.025em'
      }
    }, "To-Do"), /*#__PURE__*/React.createElement(Badge, {
      tone: "emerald",
      variant: "tint",
      shape: "pill",
      size: "md"
    }, open.length, " open"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "RefreshCw",
        size: 13
      }),
      style: {
        marginLeft: 'auto'
      }
    }, "Refresh")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '14px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Input, {
      size: "lg",
      style: {
        flex: '1 1 220px'
      },
      value: q,
      onChange: setQ,
      placeholder: "Add a to-do\u2026 (\"renew passport tomorrow !high @long\")"
    }), /*#__PURE__*/React.createElement(Select, {
      value: pri,
      onChange: setPri,
      options: ['Low', 'Medium', 'High', 'Critical']
    }), /*#__PURE__*/React.createElement(Select, {
      value: "Short",
      options: ['Short', 'Long']
    }), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      variant: "success",
      onClick: add,
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Plus",
        size: 14
      })
    }, "Add")), /*#__PURE__*/React.createElement(FilterTabs, {
      value: tab,
      onChange: setTab,
      items: [{
        id: 'open',
        label: 'Open',
        count: open.length
      }, {
        id: 'short',
        label: 'Short term',
        count: open.length
      }, {
        id: 'long',
        label: 'Long term',
        count: 0
      }, {
        id: 'done',
        label: 'Done',
        count: items.length - open.length
      }]
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: '1px solid var(--border)'
      }
    }, shown.map(i => {
      const a = i.id === sel;
      return /*#__PURE__*/React.createElement("div", {
        key: i.id,
        onClick: () => setSel(i.id),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 16px',
          background: a ? 'var(--bg-card-hover)' : 'var(--bg-card)',
          borderBottom: '1px solid var(--border-subtle)',
          cursor: 'pointer'
        }
      }, /*#__PURE__*/React.createElement("span", {
        onClick: e => e.stopPropagation()
      }, /*#__PURE__*/React.createElement(Check, {
        done: i.done,
        onClick: () => toggle(i.id)
      })), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          fontSize: 16,
          color: i.done ? 'var(--text-muted)' : 'var(--text-primary)',
          textDecoration: i.done ? 'line-through' : 'none'
        }
      }, i.t), /*#__PURE__*/React.createElement(Badge, {
        tone: SEV[i.s][0],
        variant: "tint"
      }, SEV[i.s][1]), /*#__PURE__*/React.createElement("span", {
        style: {
          width: 16,
          display: 'flex'
        }
      }, i.r && /*#__PURE__*/React.createElement(Icon, {
        name: "Sparkles",
        size: 14,
        color: "var(--violet-400)"
      })));
    }))), cur && /*#__PURE__*/React.createElement(Drawer, {
      item: cur,
      onClose: () => setSel(null),
      onToggle: () => toggle(cur.id)
    }));
  }
  window.TodoView = TodoView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/TodoView.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.AreaChart = __ds_scope.AreaChart;

__ds_ns.BarChart = __ds_scope.BarChart;

__ds_ns.DonutChart = __ds_scope.DonutChart;

__ds_ns.Sparkline = __ds_scope.Sparkline;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.CountBadge = __ds_scope.CountBadge;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Kbd = __ds_scope.Kbd;

__ds_ns.LiveBadge = __ds_scope.LiveBadge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.FilterTabs = __ds_scope.FilterTabs;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.ToggleGroup = __ds_scope.ToggleGroup;

__ds_ns.ActivityFeed = __ds_scope.ActivityFeed;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.PulseGraph = __ds_scope.PulseGraph;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.StatusOrb = __ds_scope.StatusOrb;

__ds_ns.StreamingText = __ds_scope.StreamingText;

__ds_ns.Drawer = __ds_scope.Drawer;

__ds_ns.DropdownMenu = __ds_scope.DropdownMenu;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Tooltip = __ds_scope.Tooltip;

})();
