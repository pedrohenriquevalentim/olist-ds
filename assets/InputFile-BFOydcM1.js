import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{Desabilitado as l,ErroPorTamanho as u,Playground as d,Preenchido as f,n as p,t as m}from"./InputFile.stories-DACzLdwp.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`inputfile`,children:`InputFile`}),`
`,(0,_.jsx)(r.p,{children:`Área para anexar um único arquivo, por clique, teclado (Enter ou Espaço) ou arrastando e soltando. Use para comprovantes, documentos e planilhas de importação.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { InputFile } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`const [arquivo, setArquivo] = useState<File | null>(null);

<InputFile
  label="Comprovante"
  hasSupport
  supportText="Formatos aceitos: PDF e imagens. Tamanho máximo: 5 MB."
  accept=".pdf,image/*"
  maxSize={5 * 1024 * 1024}
  value={arquivo}
  onChange={setArquivo}
  onError={(motivo) => console.warn(motivo)}
/>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(t,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`arquivo-preenchido`,children:`Arquivo preenchido`}),`
`,(0,_.jsx)(r.p,{children:`No estado preenchido o nome do arquivo aparece com ícone de confirmação e um botão "Remover arquivo" devolve o foco à área de envio.`}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`erro-por-tamanho`,children:`Erro por tamanho`}),`
`,(0,_.jsxs)(r.p,{children:[`Arquivos fora de `,(0,_.jsx)(r.code,{children:`accept`}),` ou acima de `,(0,_.jsx)(r.code,{children:`maxSize`}),` não são aceitos: o campo entra em erro e a mensagem aparece no apoio com `,(0,_.jsx)(r.code,{children:`role="alert"`}),`. O erro nunca depende só da cor.`]}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[`A área tem `,(0,_.jsx)(r.code,{children:`role="button"`}),` e abre o seletor nativo com clique, Enter e Espaço.`]}),`
`,(0,_.jsxs)(r.li,{children:[`O arquivo anexado é anunciado ("nome anexado") por uma região `,(0,_.jsx)(r.code,{children:`aria-live="polite"`}),`.`]}),`
`,(0,_.jsx)(r.li,{children:`Informe formatos e tamanho máximo no texto de apoio.`}),`
`]}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};