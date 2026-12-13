import { useEffect } from 'react';
import { X } from 'lucide-react';

export type FooterModalType = 'suporte' | 'termos' | null;

interface InfoModalProps {
  type: FooterModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isSupport = type === 'suporte';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040914]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-[#0F1E38] p-6 text-white shadow-2xl ring-1 ring-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="modal-title" className="text-lg font-bold text-white">
            {isSupport ? 'Suporte Resolve em Casa' : 'Termos de Uso e Segurança'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
          {isSupport ? (
            <>
              <p>
                Após a compra de R$ 14,90 na Cakto, o link de acesso chega automaticamente no
                e-mail informado no checkout. Confira também a caixa de spam ou promoções.
              </p>
              <p>
                Precisa de ajuda com seu pedido, reembolso dentro dos 7 dias de garantia ou dúvida
                de acesso? Utilize o canal de atendimento informado no seu comprovante da Cakto ou
                envie mensagem pelo nosso contato oficial:
              </p>
              <p className="font-semibold text-[#FBBF24]">contato@resolveemcasa.com.br</p>
            </>
          ) : (
            <>
              <p>
                O Resolve em Casa é um aplicativo de orientação prática para pequenos reparos
                domésticos. Os guias têm caráter educativo e de apoio.
              </p>
              <p>
                Segurança em primeiro lugar: antes de qualquer intervenção elétrica ou hidráulica,
                desligue o disjuntor correspondente ou feche o registro de água.
              </p>
              <p>
                Sempre respeite o Termômetro de Risco do aplicativo: serviços estruturais, rede de
                gás, alta tensão ou instalações complexas devem ser realizados por um profissional
                habilitado.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-[#102E63] px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-[#173D80] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
