import { useState } from 'react';
import SHA1 from 'crypto-js/sha1';
import { Shield, KeyRound, Eye, EyeOff, Wand2 } from 'lucide-react';

export function PasswordChecker() {
  const [senha, setSenha] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const calcularForca = (texto: string) => {
    if (!texto) return 0;
    let forca = 0;
    if (texto.length >= 8) forca += 25;
    if (/[A-Z]/.test(texto) && /[a-z]/.test(texto)) forca += 25;
    if (/\d/.test(texto)) forca += 25;
    if (/[^A-Za-z0-9]/.test(texto)) forca += 25;
    return forca;
  };

  const forcaSenha = calcularForca(senha);

  let corBarra = "bg-red-500";
  if (forcaSenha === 100) corBarra = "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]";
  else if (forcaSenha >= 50) corBarra = "bg-yellow-500";

  async function verificarSenha(event: React.FormEvent) {
    event.preventDefault();
    if (!senha) return;

    setLoading(true);
    setStatus("Encrypting credential...");

    const hashCompleto = SHA1(senha).toString().toUpperCase();
    const prefixo = hashCompleto.substring(0, 5);
    const sufixo = hashCompleto.substring(5);

    try {
      const resposta = await fetch(`https://api.pwnedpasswords.com/range/${prefixo}`);

      if (resposta.status === 429) {
        setStatus("ERROR: Rate limit exceeded. Please wait a few seconds and try again.");
        return;
      }

      if (!resposta.ok) {
        throw new Error("API Connection Failed");
      }

      const dadosTexto = await resposta.text();
      const linhasDeVazamento = dadosTexto.split('\n');

      const vazamentoEncontrado = linhasDeVazamento.find(linha => linha.trim().startsWith(sufixo));

      if (vazamentoEncontrado) {
        const quantidade = parseInt(vazamentoEncontrado.split(':')[1]).toLocaleString('en-US');
        setStatus(`CRITICAL: Credential exposed ${quantidade} times in known data breaches.`);
      } else {
        setStatus("SECURE: Credential not found in known data breaches.");
      }

    } catch {
      setStatus("ERROR: Connection to global database failed.");
    } finally {
      setLoading(false);
    }
  }

const gerarSenhaSegura = () => {
  const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const minusculas = "abcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const simbolos = "!@#$%^&*()_+";

  const todosCaracteres = maiusculas + minusculas + numeros + simbolos;

  const caracteres = [
    maiusculas,
    minusculas,
    numeros,
    simbolos
  ].map(grupo => {
    const indice = crypto.getRandomValues(new Uint32Array(1))[0] % grupo.length;
    return grupo[indice];
  });

  while (caracteres.length < 16) {
    const indice = crypto.getRandomValues(new Uint32Array(1))[0] % todosCaracteres.length;
    caracteres.push(todosCaracteres[indice]);
  }

  for (let i = caracteres.length - 1; i > 0; i--) {
    const indice = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [caracteres[i], caracteres[indice]] = [caracteres[indice], caracteres[i]];
  }

  const novaSenha = caracteres.join("");

  setSenha(novaSenha);
  setStatus("");
  setMostrarSenha(true);
};

  return (
    <div className="w-full max-w-2xl px-4 flex flex-col items-center">

      {/* ÍCONE DE ESCUDO */}
      <div className="flex justify-center mb-6">
        <div className="bg-[#00a8ff]/10 p-4 rounded-xl border border-[#00a8ff]/20 shadow-[0_0_15px_rgba(0,168,255,0.15)]">
          <Shield className="w-8 h-8 text-[#00a8ff]" />
        </div>
      </div>

      {/* TÍTULOS PRINCIPAIS */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Secure Your Credentials
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-md mx-auto leading-relaxed">
          Enter a password to check if it has been exposed in a known data breach. We do not store your search.
        </p>
      </div>

      {/* FORMULÁRIO */}
      <form onSubmit={verificarSenha} className="w-full">

        {/* Barra de Busca */}
        <div className="flex flex-col sm:flex-row w-full bg-[#0a0a0a] border border-zinc-800 rounded-md overflow-hidden focus-within:border-[#00a8ff]/50 transition-all duration-200">

          <div className="flex items-center flex-1 pl-4 h-14 md:h-16">
            <KeyRound className="w-5 h-5 text-zinc-500 flex-shrink-0" />

            <input
              type={mostrarSenha ? "text" : "password"}
              placeholder="Enter password to check"
              value={senha}
              onChange={(e) => {
                setSenha(e.target.value);
                setStatus("");
              }}
              className="flex-1 bg-transparent text-white px-4 h-full outline-none placeholder-zinc-600 font-sans text-sm md:text-base border-none focus:ring-0 min-w-0"
            />

            {/* BOTÃO DA VARINHA MÁGICA */}
            <button
              type="button"
              onClick={gerarSenhaSegura}
              className="h-full px-2 text-zinc-500 hover:text-[#00a8ff] transition-colors flex items-center justify-center flex-shrink-0"
              title="Generate secure password"
            >
              <Wand2 className="w-5 h-5" />
            </button>

            {/* BOTÃO DO OLHO */}
            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              className="h-full px-2 pr-4 text-zinc-500 hover:text-white transition-colors flex items-center justify-center flex-shrink-0"
              title={mostrarSenha ? "Hide password" : "Show password"}
            >
              {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5 text-zinc-400" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || !senha}
            className={`
              w-full sm:w-auto bg-[#00a8ff] text-black font-extrabold px-8 h-14 md:h-16 uppercase tracking-[0.1em] text-xs md:text-sm
              hover:bg-[#0090e0] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0
            `}
          >
            {loading ? 'Checking...' : 'Check Security'}
          </button>
        </div>

        {/* BARRA DE FORÇA */}
        <div className="flex items-center justify-between w-full mt-4 px-2 text-[10px] md:text-xs font-mono text-zinc-500 tracking-widest uppercase">
          <span>Strength</span>
          <div className="flex-1 mx-4 h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out ${corBarra}`}
              style={{ width: `${forcaSenha}%` }}
            ></div>
          </div>
          <span className="w-8 text-right">{forcaSenha}%</span>
        </div>

        {/* ALERTA DE STATUS */}
        {status && (
          <div className={`mt-6 p-4 rounded-md border text-xs md:text-sm font-mono flex items-center justify-center text-center leading-relaxed
            ${status.startsWith('SECURE') ? 'border-green-500/30 bg-green-500/10 text-green-400' : ''}
            ${status.startsWith('CRITICAL') ? 'border-red-500/30 bg-red-500/10 text-red-400' : ''}
            ${status.startsWith('Encrypt') || status.startsWith('Buscando') ? 'border-[#00a8ff]/30 bg-[#00a8ff]/10 text-[#00a8ff]' : ''}
            ${status.startsWith('ERROR') ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400' : ''}
          `}>
            {status}
          </div>
        )}

      </form>
    </div>
  )
}