import { useEffect } from "react";

type Props = {
  botId: string;
  token?: string; // 建议从运行时/环境变量注入，不要写死
  iframe?: boolean; // 想嵌入到某个容器就设 true + targetSelector
  targetSelector?: string; // 例如 "#coze-chat"
  zIndex?: number;
  autoOpen?: boolean;
  sdkUrl?: string;
};

export default function CozeChat({
  botId,
  token,
  iframe = false,
  targetSelector,
  zIndex = 2147483000,
  autoOpen = true,
  sdkUrl = "https://sf-cdn.coze.com/obj/unpkg-va/flow-platform/chat-app-sdk/1.2.0-beta.10/libs/oversea/index.js",
}: Props) {
  useEffect(() => {
    // 仅在浏览器端执行
    if (typeof window === "undefined") return;

    const anyWin = window as any;

    // 若已加载过 SDK，就不重复插入 <script>
    const existed = document.querySelector<HTMLScriptElement>(
      `script[data-coze-sdk="1"]`
    );
    if (!existed) {
      const s = document.createElement("script");
      s.src = sdkUrl;
      s.async = true;
      s.setAttribute("data-coze-sdk", "1");
      s.onload = initCoze;
      s.onerror = () => console.error("Failed to load Coze SDK:", sdkUrl);
      document.body.appendChild(s);
    } else {
      initCoze();
    }

    function initCoze() {
      if (!anyWin.CozeWebSDK) {
        // SDK 还没挂上，全局 onload 回调会再次触发
        return;
      }
      // 已存在则不重复初始化
      if (anyWin.__cozeClientInited) return;

      const config: any = {
        config: {
          type: "bot",
          bot_id: botId,
          isIframe: iframe,
          ...(iframe && targetSelector ? { target: targetSelector } : {}),
        },
        ui: { base: { zIndex } },
      };

      if (token) {
        config.auth = {
          type: "token",
          token,
          onRefreshToken: () => token,
        };
      }

      const client = new anyWin.CozeWebSDK.WebChatClient(config);
      if (autoOpen && typeof client.open === "function") client.open();

      anyWin.__cozeClientInited = true; // 简单幂等标记
    }
  }, [botId, token, iframe, targetSelector, zIndex, autoOpen, sdkUrl]);

  return null;
}
