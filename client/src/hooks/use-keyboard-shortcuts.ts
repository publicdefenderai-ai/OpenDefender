import { useEffect, useCallback } from "react";

interface KeyboardShortcutOptions {
  enabled?: boolean;
}

export function useKeyboardShortcuts(options: KeyboardShortcutOptions = {}) {
  const { enabled = true } = options;

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled || event.defaultPrevented || event.isComposing || event.repeat) return;
    // Modal dialogs own their keyboard interactions, including Escape.
    if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;

    const target = event.target as HTMLElement;
    const isInputFocused = 
      target.tagName === "INPUT" || 
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" ||
      target.isContentEditable;

    if (event.key === "/" && !isInputFocused) {
      event.preventDefault();
      const searchInput = document.querySelector<HTMLInputElement>(
        'input[data-testid*="search"], input[placeholder*="Search"], input[placeholder*="search"]'
      );
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    if (event.key === "Escape") {
      const closeButton = document.querySelector<HTMLButtonElement>(
        '[data-testid="dialog-close"], [aria-label="Close"], button[class*="DialogClose"], [data-radix-collection-item][aria-label="Close"]'
      );
      if (closeButton) {
        closeButton.click();
        return;
      }

      if (isInputFocused) {
        target.blur();
      }
    }

    if (event.key === "?" && !isInputFocused) {
      event.preventDefault();
      const helpEvent = new CustomEvent("show-keyboard-shortcuts");
      window.dispatchEvent(helpEvent);
    }

    if (event.key === "g" && !isInputFocused) {
      const waitForSecondKey = (e: KeyboardEvent) => {
        window.removeEventListener("keydown", waitForSecondKey);
        
        if (e.key === "h") {
          e.preventDefault();
          window.location.href = "/";
        } else if (e.key === "r") {
          e.preventDefault();
          window.location.href = "/rights-info";
        } else if (e.key === "d") {
          e.preventDefault();
          window.location.href = "/document-library";
        } else if (e.key === "c") {
          e.preventDefault();
          window.location.href = "/chat";
        }
      };
      
      setTimeout(() => {
        window.addEventListener("keydown", waitForSecondKey, { once: true });
        setTimeout(() => {
          window.removeEventListener("keydown", waitForSecondKey);
        }, 1000);
      }, 0);
    }
  }, [enabled]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}

export const KEYBOARD_SHORTCUTS = [
  { keys: ["Ctrl+K / ⌘+K"], description: { en: "Search this site", es: "Buscar en el sitio", zh: "搜索网站" } },
  { keys: ["?"], description: { en: "Show keyboard shortcuts", es: "Mostrar atajos de teclado", zh: "显示键盘快捷键" } },
  { keys: ["/"], description: { en: "Focus page search", es: "Enfocar la búsqueda de la página", zh: "聚焦页面搜索框" } },
  { keys: ["Esc"], description: { en: "Close dialog / unfocus", es: "Cerrar diálogo / quitar el foco", zh: "关闭对话框／取消焦点" } },
  { keys: ["g", "h"], description: { en: "Go to Home", es: "Ir al inicio", zh: "前往首页" } },
  { keys: ["g", "r"], description: { en: "Go to Rights Info", es: "Ir a información sobre derechos", zh: "前往权利信息" } },
  { keys: ["g", "d"], description: { en: "Go to Documents", es: "Ir a documentos", zh: "前往文件" } },
  { keys: ["g", "c"], description: { en: "Go to Chat", es: "Ir al chat", zh: "前往聊天" } },
];

export function showKeyboardShortcuts() {
  const helpEvent = new CustomEvent("show-keyboard-shortcuts");
  window.dispatchEvent(helpEvent);
}
