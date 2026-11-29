// node_modules/@comobytes/agent-crew-sdk/dist/web.js
var defineWebPlugin = (definition) => definition;

// src/HelloTab.tsx
const __shared_react_0 = globalThis.__AGENT_CREW__.shared["react"];
const { useEffect, useState } = __shared_react_0;
const __shared_antd_1 = globalThis.__AGENT_CREW__.shared["antd"];
const { Alert, Card, Typography } = __shared_antd_1;
const __shared_styled_components_2 = globalThis.__AGENT_CREW__.shared["styled-components"];
const styled = __shared_styled_components_2.default ?? __shared_styled_components_2;
const __shared_react_jsx_runtime_3 = globalThis.__AGENT_CREW__.shared["react/jsx-runtime"];
const { jsx } = __shared_react_jsx_runtime_3;
var Page = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.token.marginSM}px;
  padding: ${({ theme }) => theme.token.padding}px;
`;
var HelloTab = ({ ctx }) => {
  const [message, setMessage] = useState("Loading\u2026");
  const [error, setError] = useState("");
  useEffect(() => {
    ctx.api("/hello").then((r) => setMessage(r.message)).catch((e) => setError(e.message));
  }, [ctx]);
  return /* @__PURE__ */ jsx(Page, { children: error ? /* @__PURE__ */ jsx(
    Alert,
    {
      type: "error",
      title: error
    }
  ) : /* @__PURE__ */ jsx(Card, { size: "small", children: /* @__PURE__ */ jsx(Typography.Text, { children: message }) }) });
};

// src/web.tsx
var web_default = defineWebPlugin({ Tab: HelloTab });
export {
  web_default as default
};
