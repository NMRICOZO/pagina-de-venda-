import { useState } from 'react';
import { X } from 'lucide-react';

type LegalDoc = 'privacidade' | 'termos' | null;

export function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);

  return (
    <footer className="bg-[#17452D] text-[#FFF4DC] pt-10 pb-24 md:pb-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15 text-center md:text-left">
          <div>
            <p className="font-display font-bold text-lg text-white">
              Kit Natal Encantado na Escola
            </p>
            <p className="text-sm text-[#FFF4DC]/80 mt-1">
              Produto digital em PDF para impressão · Não há envio de produto físico.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => setOpenDoc('privacidade')}
              className="text-[#FFF4DC]/85 hover:text-[#F4C542] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => setOpenDoc('termos')}
              className="text-[#FFF4DC]/85 hover:text-[#F4C542] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Termos de Uso
            </button>
          </div>
        </div>

        <div className="pt-6 text-center text-xs sm:text-sm text-[#FFF4DC]/75 leading-relaxed">
          <p>
            © {new Date().getFullYear()} Kit Natal Encantado na Escola. Todos os
            direitos reservados.
          </p>
          <p className="mt-1">
            Material digital protegido por direitos autorais, destinado
            exclusivamente ao uso pessoal e educacional em sala de aula. É proibida
            a reprodução comercial ou redistribuição dos arquivos.
          </p>
        </div>
      </div>

      {openDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setOpenDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white text-[#17452D] p-6 shadow-2xl border border-[#17452D]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3
                id="legal-modal-title"
                className="font-display font-bold text-xl"
              >
                {openDoc === 'privacidade'
                  ? 'Política de Privacidade'
                  : 'Termos de Uso'}
              </h3>
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                aria-label="Fechar janela"
                className="w-9 h-9 rounded-lg bg-[#FFF4DC] text-[#17452D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {openDoc === 'privacidade' ? (
              <div className="space-y-3 text-sm text-[#526456] leading-relaxed">
                <p>
                  Esta página apresenta o produto digital Kit Natal Encantado na
                  Escola. O processamento do pagamento e a coleta dos dados
                  necessários para emissão do pedido e envio das instruções de
                  acesso ocorrem diretamente na plataforma oficial de checkout.
                </p>
                <p>
                  Não coletamos nem armazenamos dados bancários ou informações
                  sensíveis diretamente nesta página de apresentação.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-[#526456] leading-relaxed">
                <p>
                  Ao adquirir o Kit Natal Encantado na Escola, você recebe licença de
                  uso pessoal e pedagógico para imprimir os materiais em PDF e
                  utilizá-los com sua turma.
                </p>
                <p>
                  Não é permitida a revenda, doação pública, compartilhamento em
                  grupos abertos ou comercialização dos arquivos digitais ou
                  impressos.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
