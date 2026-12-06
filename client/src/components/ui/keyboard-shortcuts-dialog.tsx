import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { KEYBOARD_SHORTCUTS } from "@/hooks/use-keyboard-shortcuts";
import { useTranslation } from "react-i18next";
import { Keyboard } from "lucide-react";

const COPY = {
  en: { title: "Keyboard Shortcuts", description: "Quick navigation shortcuts", then: "then", close: "Press Esc to close" },
  es: { title: "Atajos de teclado", description: "Atajos para navegar rápidamente", then: "luego", close: "Presione Esc para cerrar" },
  zh: { title: "键盘快捷键", description: "快速导航快捷键", then: "然后", close: "按 Esc 关闭" },
};

export function KeyboardShortcutsDialog() {
  const { i18n } = useTranslation();
  const language = i18n.language?.startsWith('es') ? 'es' : i18n.language?.startsWith('zh') ? 'zh' : 'en';
  const copy = COPY[language];
  const [open, setOpen] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleShowShortcuts = () => {
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    };
    window.addEventListener("show-keyboard-shortcuts", handleShowShortcuts);
    return () => window.removeEventListener("show-keyboard-shortcuts", handleShowShortcuts);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-keyboard-shortcuts" onCloseAutoFocus={(event) => {
        event.preventDefault();
        const previous = previousFocusRef.current;
        if (previous?.isConnected && previous.getClientRects().length) previous.focus();
      }}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="h-5 w-5" />
            {copy.title}
          </DialogTitle>
          <DialogDescription>
            {copy.description}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-4">
          {KEYBOARD_SHORTCUTS.map((shortcut, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3 text-sm"
              data-testid={`shortcut-${index}`}
            >
              <span className="text-muted-foreground">{shortcut.description[language]}</span>
              <div className="flex shrink-0 items-center gap-1">
                {shortcut.keys.map((key, keyIndex) => (
                  <span key={keyIndex} className="flex shrink-0 items-center gap-1">
                    {keyIndex > 0 && <span className="text-muted-foreground text-xs">{copy.then}</span>}
                    <kbd className="px-2 py-1 text-xs font-semibold text-foreground bg-muted border border-border rounded shadow-sm">
                      {key}
                    </kbd>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center">
          {copy.close}
        </p>
      </DialogContent>
    </Dialog>
  );
}
