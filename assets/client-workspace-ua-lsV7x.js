import { createScreenshotInput } from "./client-screenshots-v4.js";
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./zip.js-B5icN-xD.js",
      "./index-wykoeDUA.js",
      "./index-CasoGwKE.css",
    ]),
) => i.map((i) => d[i]);
import {
  _ as e,
  c as t,
  f as n,
  g as r,
  h as i,
  i as a,
  m as o,
  n as s,
  o as c,
  p as l,
  r as u,
  s as d,
  t as f,
  v as p,
} from "./index-wykoeDUA.js";
var m = p(),
  ScreenshotInput = createScreenshotInput(m),
  h = { chat: `housegate-chat-analysis`, campaigns: `housegate-meta-leads` },
  g = class extends Error {};
async function _(e, t, n, r) {
  let {
    data: { session: i },
  } = await u.auth.getSession();
  if (!i) throw new g(`forbidden`);
  let a = new URL(`${f}/functions/v1/${h[e]}`);
  a.search = t.toString();
  let o = await fetch(a, {
      method: `POST`,
      headers: { authorization: `Bearer ${i.access_token}`, apikey: s },
      body: n,
      signal: r,
      cache: `no-store`,
    }),
    c = await o.json().catch(() => ({}));
  if (!o.ok)
    throw new g(typeof c.code == `string` ? c.code : `service_unavailable`);
  return c;
}
var v = e(),
  y = {
    name: ``,
    page_id: ``,
    form_id: ``,
    meta_campaign_id: ``,
    staff_emails: [],
  },
  b = {
    assigned: `اتوزّع`,
    existing: `عميل موجود`,
    no_phone: `رقم التواصل ناقص`,
    multiple_clients: `الرقم مسجّل لأكتر من عميل`,
    no_active_staff: `مفيش موظف متاح للتوزيع`,
  };
const clientStages = {new:"جديد",contacted:"تم التواصل",interested:"مهتم",scheduled:"معاينة محددة",viewing:"تمت المعاينة",negotiating:"تفاوض",sold:"تم البيع",lost:"مفقود"};
function x({ t: e }) {
  let [t, n] = (0, m.useState)(),
    [r, i] = (0, m.useState)(),
    [a, o] = (0, m.useState)(0),
    [s, c] = (0, m.useState)(0),
    [l, d] = (0, m.useState)(),
    [f, p] = (0, m.useState)(!1),
    [h, x] = (0, m.useState)(!0),
    [S, C] = (0, m.useState)(``),
    [w, T] = (0, m.useState)(``),
    [E, D] = (0, m.useState)(),
    [O, k] = (0, m.useState)(),
    A = t?.campaigns.find((e) => e.id === r);
  ((0, m.useEffect)(() => {
    let e = new AbortController();
    return (
      x(!0),
      C(``),
      (async () => {
        try {
          let { data: t, error: i } = await u
            .rpc(`housegate_campaign_console_v1`, {
              selected_id: r ?? null,
              page_offset: a,
            })
            .abortSignal(e.signal);
          if (e.signal.aborted) return;
          if (i) throw i;
          n(t);
        } catch {
          e.signal.aborted || C(`تعذر تحميل الحملات.`);
        } finally {
          e.signal.aborted || x(!1);
        }
      })(),
      () => e.abort()
    );
  }, [r, a, s]),
    (0, m.useEffect)(() => {
      if ((k(void 0), D(void 0), !r)) return;
      let e = new AbortController(),
        t = new Blob([JSON.stringify({ action: `status`, campaignId: r })], {
          type: `application/json`,
        });
      return (
        _(`campaigns`, new URLSearchParams({ mode: `admin` }), t, e.signal)
          .then((t) => {
            e.signal.aborted || k(t);
          })
          .catch(() => {}),
        () => e.abort()
      );
    }, [r,s, A?.page_id, A?.form_id]));
  function j(e) {
    (i(e), d(void 0), o(0), T(``));
  }
  async function M(e) {
    if ((e.preventDefault(), !(!l || f))) {
      if (!l.staff_emails.length)
        return C(`اختار موظف واحد على الأقل للتوزيع.`);
      (p(!0), C(``));
      try {
        let { data: e, error: t } = await u.rpc(`housegate_save_campaign_v1`, {
          selected_id: l.id ?? null,
          campaign_name: l.name,
          source_page: l.page_id,
          source_form: l.form_id,
          source_campaign: l.meta_campaign_id,
          recipients: l.staff_emails,
        });
        if (t) throw t;
        (j(e), c((e) => e + 1), T(`تم حفظ الحملة.`));
      } catch (e) {
        C(
          (e && typeof e == `object` && `code` in e ? e.code : void 0) ===
            `23505`
            ? `الصفحة والفورم والحملة دول متسجلين بالفعل.`
            : `تعذر حفظ الحملة. راجع البيانات وحاول تاني.`,
        );
      } finally {
        p(!1);
      }
    }
  }
  async function N() {
    if (!(!r || f)) {
      (p(!0), C(``), T(``));
      try {
        let e = new Blob(
            [
              JSON.stringify({
                action: `sync`,
                campaignId: r,
                after: E ?? null,
              }),
            ],
            { type: `application/json` },
          ),
          t = await _(`campaigns`, new URLSearchParams({ mode: `admin` }), e);
        (D(t.after),
          T(
            t.after
              ? `اتراجعت الدفعة. تقدر تكمل الدفعة اللي بعدها.`
              : `تمت مراجعة تسجيلات الفورم المتاحة.`,
          ),
          c((e) => e + 1));
      } catch (e) {
        C(
          e instanceof g && e.message === `meta_not_configured`
            ? `استيراد التسجيلات محتاج ربط صفحة Meta الأول.`
            : `تعذر استيراد التسجيلات من Meta. جرّب تاني.`,
        );
      } finally {
        p(!1);
      }
    }
  }
  return (0, v.jsxs)(`section`, {
    className: `client-form`,
    "aria-labelledby": `campaign-title`,
    children: [
      (0, v.jsxs)(`div`, {
        className: `client-card-title`,
        children: [
          (0, v.jsx)(`h2`, {
            id: `campaign-title`,
            children: e(`الحملات الإعلانية`),
          }),
          t &&
            !l &&
            (0, v.jsx)(`button`, {
              type: `button`,
              className: `button primary`,
              disabled: f,
              onClick: () => d(y),
              children: e(`إضافة حملة`),
            }),
        ],
      }),
      S && (0, v.jsx)(`p`, { role: `alert`, children: e(S) }),
      w && (0, v.jsx)(`p`, { role: `status`, children: e(w) }),
      h && (0, v.jsx)(`p`, { role: `status`, children: e(`جاري التحميل…`) }),
      !h &&
        !t &&
        (0, v.jsx)(`button`, {
          className: `button secondary`,
          type: `button`,
          onClick: () => c((e) => e + 1),
          children: e(`حاول تاني`),
        }),
      l &&
        (0, v.jsxs)(`form`, {
          onSubmit: M,
          className: `campaign-form`,
          children: [
            (0, v.jsxs)(`div`, {
              className: `client-fields`,
              children: [
                (0, v.jsxs)(`label`, {
                  children: [
                    e(`اسم الحملة`),
                    (0, v.jsx)(`input`, {
                      required: !0,
                      maxLength: 120,
                      value: l.name,
                      onChange: (e) => d({ ...l, name: e.target.value }),
                    }),
                  ],
                }),
                (0, v.jsxs)(`label`, {
                  children: [
                    e(`معرّف صفحة فيسبوك`),
                    (0, v.jsx)(`input`, {
                      required: !0,
                      dir: `ltr`,
                      inputMode: `numeric`,
                      pattern: `[0-9]{3,30}`,
                      value: l.page_id,
                      onChange: (e) => d({ ...l, page_id: e.target.value }),
                    }),
                  ],
                }),
                (0, v.jsxs)(`label`, {
                  children: [
                    e(`معرّف فورم الإعلان`),
                    (0, v.jsx)(`input`, {
                      required: !0,
                      dir: `ltr`,
                      inputMode: `numeric`,
                      pattern: `[0-9]{3,30}`,
                      value: l.form_id,
                      onChange: (e) => d({ ...l, form_id: e.target.value }),
                    }),
                  ],
                }),
                (0, v.jsxs)(`label`, {
                  children: [
                    e(`معرّف الحملة في Meta (اختياري)`),
                    (0, v.jsx)(`input`, {
                      dir: `ltr`,
                      inputMode: `numeric`,
                      pattern: `[0-9]{3,30}`,
                      value: l.meta_campaign_id,
                      onChange: (e) =>
                        d({ ...l, meta_campaign_id: e.target.value }),
                    }),
                  ],
                }),
              ],
            }),
            (0, v.jsx)(`p`, {
              children: e(
                `حدّد معرّف الحملة لو نفس الفورم مستخدم في أكتر من حملة.`,
              ),
            }),
            (0, v.jsxs)(`fieldset`, {
              className: `campaign-staff`,
              children: [
                (0, v.jsx)(`legend`, {
                  children: e(`الموظفين المشاركين في التوزيع`),
                }),
                t?.staff.length === 0 &&
                  (0, v.jsx)(`p`, {
                    children: e(
                      `ضيف أعضاء للفريق الأول عشان يتوزع عليهم العملاء.`,
                    ),
                  }),
                t?.staff.map((e) =>
                  (0, v.jsxs)(
                    `label`,
                    {
                      children: [
                        (0, v.jsx)(`input`, {
                          type: `checkbox`,
                          checked: l.staff_emails.includes(e.email),
                          onChange: (t) => {
                            let n = new Set(l.staff_emails);
                            (t.target.checked
                              ? n.add(e.email)
                              : n.delete(e.email),
                              d({ ...l, staff_emails: [...n] }));
                          },
                        }),
                        e.name,
                      ],
                    },
                    e.email,
                  ),
                ),
              ],
            }),
            (0, v.jsxs)(`div`, {
              className: `clients-toolbar`,
              children: [
                (0, v.jsx)(`button`, {
                  className: `button primary`,
                  type: `submit`,
                  disabled: f,
                  children: e(`حفظ`),
                }),
                (0, v.jsx)(`button`, {
                  className: `button secondary`,
                  type: `button`,
                  disabled: f,
                  onClick: () => d(void 0),
                  children: e(`إلغاء`),
                }),
              ],
            }),
          ],
        }),
      !l &&
        t?.campaigns.length === 0 &&
        (0, v.jsx)(`p`, { children: e(`لسه مفيش حملات مسجلة.`) }),
      !l &&
        !!t?.campaigns.length &&
        (0, v.jsx)(`div`, {
          className: `client-fields`,
          children: (0, v.jsxs)(`label`, {
            children: [
              e(`اختار الحملة`),
              (0, v.jsxs)(`select`, {
                value: r ?? ``,
                disabled: f,
                onChange: (e) => j(e.target.value || void 0),
                children: [
                  (0, v.jsx)(`option`, {
                    value: ``,
                    children: e(`اختار الحملة`),
                  }),
                  t?.campaigns.map((e) =>
                    (0, v.jsxs)(
                      `option`,
                      {
                        value: e.id,
                        children: [e.name, ` (`, e.lead_count, `)`],
                      },
                      e.id,
                    ),
                  ),
                ],
              }),
            ],
          }),
        }),
      !l &&
        A &&
        (0, v.jsxs)(v.Fragment, {
          children: [
            v.jsx("dl",{className:"campaign-outcomes",children:[
              ["التسجيلات",A.lead_count],["وصلوا للمعاينة",A.viewing_count ?? 0],["المبيعات",A.sold_count ?? 0],[document.documentElement.lang==='ar'?"نسبة البيع":"Sales / registrations",A.lead_count?((A.sold_count||0)*100/A.lead_count).toFixed(1)+"%":"—"]
            ].map(([label,value])=>v.jsxs("div",{children:[v.jsx("dt",{children:e(label)}),v.jsx("dd",{children:value})]},label))}),
            v.jsx("p",{className:"muted",children:e("المعاينات والمبيعات بتتحسب لأول حملة سجل فيها العميل.")}),
            (0, v.jsxs)(`div`, {
              className: `clients-toolbar campaign-actions`,
              children: [
                (0, v.jsx)(`button`, {
                  type: `button`,
                  className: `button secondary`,
                  disabled: f,
                  onClick: () =>
                    d({
                      ...A,
                      meta_campaign_id: A.meta_campaign_id ?? ``,
                      staff_emails: A.staff_emails.filter((e) =>
                        t?.staff.some((t) => t.email === e),
                      ),
                    }),
                  children: e(`تعديل بيانات الحملة`),
                }),
                (0, v.jsx)(`button`, {
                  type: `button`,
                  className: `button primary`,
                  disabled: f || O?.syncConfigured !== !0,
                  onClick: () => void N(),
                  children: e(
                    f
                      ? `جاري الاستيراد…`
                      : E
                        ? `استورد الدفعة التالية`
                        : `استورد التسجيلات الموجودة`,
                  ),
                }),
                (0, v.jsx)(`button`, {
                  type: `button`,
                  className: `button secondary`,
                  disabled: h || f,
                  onClick: () => c((e) => e + 1),
                  children: e(`تحديث`),
                }),
              ],
            }),
            O?.webhookConfigured && v.jsx("p",{children:document.documentElement.lang==="ar"?"إعداد استقبال Meta موجود. راجع وصول تسجيل تجريبي.":"Meta webhook configured. Verify delivery with a test lead."}),O===undefined&&v.jsx('small',{children:document.documentElement.lang==='ar'?'لم يتم تأكيد حالة الاتصال بعد':'Connection not yet verified'}),O&&!O.webhookConfigured &&
              (0, v.jsx)(`p`, {
                children: e(
                  `وصول التسجيلات الجديدة تلقائيًا محتاج تفعيل ربط Meta.`,
                ),
              }),
            !h &&
              t?.leads.length === 0 &&
              (0, v.jsx)(`p`, {
                children: e(`لسه مفيش تسجيلات في الحملة دي.`),
              }),
            !h &&
              !!t?.leads.length &&
              (0, v.jsx)(`div`, {
                className: `campaign-table-scroll`,
                children: (0, v.jsxs)(`table`, {
                  className: `campaign-table`,
                  children: [
                    (0, v.jsx)(`thead`, {
                      children: (0, v.jsx)(`tr`, {
                        children: [
                          `اسم العميل`,
                          `رقم التواصل`,
                          `الموظف المسؤول`,
                          `الحالة`,
                          `مرحلة العميل`,
                        ].map((t) => (0, v.jsx)(`th`, { children: e(t) }, t)),
                      }),
                    }),
                    (0, v.jsx)(`tbody`, {
                      children: t?.leads.map((n) =>
                        (0, v.jsxs)(
                          `tr`,
                          {
                            children: [
                              (0, v.jsx)(`td`, { children: n.name }),
                              (0, v.jsx)(`td`, {
                                children:
                                  n.phone &&
                                  (0, v.jsx)(`bdi`, { children: n.phone }),
                              }),
                              (0, v.jsx)(`td`, {
                                children:
                                  t.staff.find(
                                    (e) => e.email === n.assignee_email,
                                  )?.name ??
                                  n.assignee_email ??
                                  `—`,
                              }),
                              (0, v.jsx)(`td`, {
                                children: e(b[n.status] ?? n.status),
                              }),
                              v.jsx("td",{children:n.pipeline_stage ? e(clientStages[n.pipeline_stage] ?? clientStages.new) : "—"}),
                            ],
                          },
                          n.meta_lead_id,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
            A.lead_count > 50 &&
              (0, v.jsxs)(`div`, {
                className: `clients-toolbar campaign-actions`,
                children: [
                  (0, v.jsx)(`button`, {
                    className: `button secondary`,
                    type: `button`,
                    disabled: a === 0 || h,
                    onClick: () => o((e) => e - 50),
                    children: e(`السابق`),
                  }),
                  (0, v.jsx)(`button`, {
                    className: `button secondary`,
                    type: `button`,
                    disabled: a + 50 >= A.lead_count || h,
                    onClick: () => o((e) => e + 50),
                    children: e(`التالي`),
                  }),
                ],
              }),
          ],
        }),
    ],
  });
}
var S = 1024 * 1024,
  C = 9e4,
  w = 10 * S,
  T = `flac,mp3,mp4,mpeg,mpga,m4a,ogg,opus,wav,webm`.split(`,`),
  E = (e) => e.split(`.`).at(-1)?.toLowerCase() ?? ``;
function D() {
  throw Error(`chat_files_invalid`);
}
async function O(e) {
  let t = [],
    n = [];
  function r(e) {
    ((!e.size || e.size > 10485760 || t.length >= 16) && D(), t.push(e));
  }
  for (let i of e) {
    let e = E(i.name);
    if (e === `txt`) (i.size > 9e4 * 4 && D(), n.push(await i.text()));
    else if (e === `zip`) {
      i.size > 55 * S && D();
      let { BlobReader: e, ZipReader: o } = await a(
          async () => {
            let { BlobReader: e, ZipReader: t } = await import(
              `./zip.js-B5icN-xD.js`
            );
            return { BlobReader: e, ZipReader: t };
          },
          __vite__mapDeps([0, 1, 2]),
          import.meta.url,
        ),
        s = new o(new e(i), { useWebWorkers: !1 });
      try {
        let e = (await s.getEntries()).filter(
            (e) => !e.directory && !e.filename.startsWith(`__MACOSX/`),
          ),
          i = e.filter((e) => E(e.filename) === `txt`),
          a = i.find((e) => /(?:^|\/)_?chat\.txt$/i.test(e.filename)) ?? i[0],
          o = e.filter((e) => T.includes(E(e.filename)));
        (o.length + t.length > 16 ||
          o.reduce((e, t) => e + t.uncompressedSize, 0) > 55 * S) &&
          D();
        for (let e of a ? [a, ...o] : o) {
          if (e.directory) continue;
          let t = e === a,
            i = t ? C * 4 : w;
          e.uncompressedSize > i && D();
          let o = [],
            s = 0;
          (await e.getData(
            new WritableStream({
              write(e) {
                ((s += e.length),
                  s > i && D(),
                  o.push(new Uint8Array(e).buffer));
              },
            }),
            { checkSignature: !0 },
          ),
            t
              ? n.push(await new Blob(o).text())
              : r(
                  new File(o, e.filename.split(/[\\/]/).at(-1) || `voice.ogg`),
                ));
        }
      } finally {
        await s.close();
      }
    } else T.includes(e) ? r(i) : D();
  }
  let i = n
    .join(
      `

`,
    )
    .trim();
  return (i.length > 9e4 && D(), { chat: i, audio: t });
}
var k = {
  analysis_not_configured: `تحليل الشات محتاج تفعيل حساب OpenAI في إعدادات الموقع.`,
  chat_too_long: `الشات أطول من الحد المتاح. اختار الجزء المتعلق بالعميل وحاول تاني.`,
  chat_files_invalid: `تعذر فتح الملفات. استخدم TXT أو ZIP أو فويس مدعوم لحد ١٠ ميجابايت للملف و١٦ فويس في المرة.`,
  transcription_failed: `تعذر تفريغ أحد الفويسات. راجع الملف أو جرّب تاني.`,
  empty_audio: `أحد الفويسات مفيهوش كلام واضح للتفريغ.`,
  chat_empty: `ارفع شات أو فويس، أو الصق نص المحادثة.`,
};
function A({ t: translate, apply, agentName, clientName }) {
  const [chat, setChat] = m.useState("");
  const [voices, setVoices] = m.useState([]);
  const [expanded, setExpanded] = m.useState(false);
  const [busy, setBusy] = m.useState(false);
  const [error, setError] = m.useState("");
  const [status, setStatus] = m.useState("");
  const activeTranscription = m.useRef();
  const english = translate("إضافة من شات") === "Add from chat";
  const localize = (arabic, translated) => (english ? translated : arabic);

  m.useEffect(() => () => activeTranscription.current?.abort(), []);

  function appendText(text) {
    setChat((current) => [current.trim(), text].filter(Boolean).join("\n\n"));
  }

  async function importFiles(files) {
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const imported = await O(files);
      if ([chat, imported.chat].filter(Boolean).join("\n\n").length > C) {
        setError(translate(k.chat_too_long));
        return;
      }
      if (voices.length + imported.audio.length > 16) {
        setError(translate(k.chat_files_invalid));
        return;
      }

      if (imported.chat) appendText(imported.chat);
      setVoices((current) => [
        ...current,
        ...imported.audio.map((file) => ({ file })),
      ]);
    } catch {
      setError(translate(k.chat_files_invalid));
    } finally {
      setBusy(false);
    }
  }

  async function transcribeVoices() {
    if (
      busy ||
      activeTranscription.current ||
      !voices.some((note) => !note.transcript)
    )
      return;

    const run = new AbortController();
    activeTranscription.current = run;
    setError("");
    setStatus(localize("جاري تفريغ الفويسات…", "Transcribing voice notes…"));
    setBusy(true);
    let text = chat;
    try {
      for (const [index, note] of voices.entries()) {
        if (note.transcript) continue;
        const { text: transcript } = await _(
          "chat",
          new URLSearchParams({
            action: "transcribe",
            format: E(note.file.name),
          }),
          note.file,
          run.signal,
        );
        run.signal.throwIfAborted();
        const lines = text.split("\n");
        const marker = lines.findIndex((line) =>
          line.toLowerCase().includes(note.file.name.toLowerCase()),
        );
        const labeled = "[" + note.file.name + "] " + transcript;
        if (marker < 0) lines.push(labeled);
        else lines[marker] += "\n" + labeled;
        text = lines.filter(Boolean).join("\n");
        if (text.length > C) throw new g("chat_too_long");
        setChat(text);
        setVoices((notes) =>
          notes.map((item, position) =>
            position === index ? { ...item, transcript } : item,
          ),
        );
      }
      setStatus(
        localize(
          "نص الفويسات اتضاف للمحادثة.",
          "Voice transcripts added to the conversation.",
        ),
      );
    } catch (failure) {
      if (!run.signal.aborted) {
        setStatus("");
        const code =
          failure instanceof g ? failure.message : "transcription_failed";
        setError(translate(k[code] ?? k.transcription_failed));
      }
    } finally {
      if (activeTranscription.current === run) {
        activeTranscription.current = undefined;
        if (!run.signal.aborted) setBusy(false);
      }
    }
  }

  return v.jsxs("div", {
    className: "client-import",
    children: [
      v.jsx("button", {
        type: "button",
        className: "button secondary",
        "aria-expanded": expanded,
        disabled: busy,
        onClick: () => setExpanded(!expanded),
        children: translate("إضافة من شات"),
      }),
      expanded &&
        v.jsxs("div", {
          className: "client-fields",
          children: [
            v.jsxs("label", {
              className: "client-full-field",
              children: [
                translate("ارفع شات أو فويس"),
                v.jsx("input", {
                  type: "file",
                  multiple: true,
                  disabled: busy,
                  accept: [
                    ".txt",
                    ".zip",
                    ...T.map((extension) => "." + extension),
                  ].join(","),
                  onChange: (event) => {
                    const files = Array.from(event.currentTarget.files ?? []);
                    event.currentTarget.value = "";
                    if (files.length) void importFiles(files);
                  },
                }),
              ],
            }),
            v.jsx(ScreenshotInput, {
              busy,
              chat,
              agentName,
              clientName,
              english,
              onBusyChange: setBusy,
              onText: appendText,
              onAnalysis: (interest, reason) =>
                apply({ name: "", phone: "", request: "", interest, reason }),
            }),
            v.jsxs("label", {
              className: "client-full-field",
              children: [
                translate("نص المحادثة"),
                v.jsx("textarea", {
                  rows: 5,
                  value: chat,
                  maxLength: C,
                  disabled: busy,
                  onChange: (event) => setChat(event.currentTarget.value),
                }),
              ],
            }),
            voices.length > 0 &&
              v.jsx("ul", {
                className: "client-import-voices client-full-field",
                children: voices.map((note, index) =>
                  v.jsxs(
                    "li",
                    {
                      children: [
                        v.jsxs("div", {
                          className: "client-card-title",
                          children: [
                            v.jsx("span", {
                              dir: "auto",
                              children: note.file.name,
                            }),
                            v.jsx("button", {
                              type: "button",
                              className: "button secondary",
                              disabled: busy,
                              onClick: () =>
                                setVoices((notes) =>
                                  notes.filter(
                                    (_, position) => position !== index,
                                  ),
                                ),
                              children: translate("إزالة الفويس"),
                            }),
                          ],
                        }),
                        note.transcript &&
                          v.jsxs("details", {
                            children: [
                              v.jsx("summary", {
                                children: translate("نص التفريغ"),
                              }),
                              v.jsx("p", {
                                dir: "auto",
                                children: note.transcript,
                              }),
                            ],
                          }),
                      ],
                    },
                    index,
                  ),
                ),
              }),
            voices.some((note) => !note.transcript) &&
              v.jsx("div", {
                className: "clients-toolbar client-full-field",
                children: v.jsx("button", {
                  type: "button",
                  className: "button secondary",
                  disabled: busy,
                  onClick: () => void transcribeVoices(),
                  children: localize("فرّغ الفويسات", "Transcribe voice notes"),
                }),
              }),
            error &&
              v.jsx("p", {
                className: "client-full-field",
                role: "alert",
                children: error,
              }),
            status &&
              v.jsx("p", {
                className: "client-full-field",
                role: "status",
                children: status,
              }),
          ],
        }),
    ],
  });
}
function j({ members: e, t }) {
  let [n, r] = (0, m.useState)(),
    [i, a] = (0, m.useState)(),
    [o, s] = (0, m.useState)(``),
    [c, l] = (0, m.useState)(``),
    [d, f] = (0, m.useState)(0);
  (0, m.useEffect)(() => {
    let e = new AbortController();
    return (
      s(``),
      (async () => {
        try {
          let { data: t, error: n } = await u
            .rpc(`housegate_crm_manage_team_v1`)
            .abortSignal(e.signal);
          if (e.signal.aborted) return;
          if (n) throw n;
          r(t ?? []);
        } catch {
          e.signal.aborted || s(`تعذر تحميل صلاحيات الفريق.`);
        }
      })(),
      () => e.abort()
    );
  }, [d]);
  async function p(e, n) {
    if (!i) {
      (a(e.email), s(``), l(``));
      try {
        let { data: i, error: a } = await u.rpc(
          `housegate_crm_manage_team_v1`,
          { candidate_email: e.email, enabled: n },
        );
        if (a) throw a;
        (r(i ?? []),
          l(
            t(
              n
                ? `تم تعيين {name} مديرًا للعملاء.`
                : `تم إلغاء صلاحية الإدارة لـ {name}.`,
              { name: e.name },
            ),
          ));
      } catch {
        s(`تعذر تعديل صلاحية العضو.`);
      } finally {
        a(void 0);
      }
    }
  }
  return (0, v.jsxs)(`section`, {
    className: `client-form`,
    "aria-labelledby": `client-manager-heading`,
    children: [
      (0, v.jsx)(`h2`, {
        id: `client-manager-heading`,
        children: t(`صلاحيات الفريق`),
      }),
      (0, v.jsx)(`p`, {
        className: `client-manager-description`,
        children: t(`مدير العملاء يقدر يشوف ويعدّل عملاء الفريق كلهم.`),
      }),
      o && (0, v.jsx)(`p`, { role: `alert`, children: t(o) }),
      c && (0, v.jsx)(`p`, { role: `status`, children: c }),
      !n &&
        (o
          ? (0, v.jsx)(`button`, {
              className: `button secondary`,
              type: `button`,
              onClick: () => f((e) => e + 1),
              children: t(`حاول تاني`),
            })
          : (0, v.jsx)(`p`, { role: `status`, children: t(`جاري التحميل…`) })),
      n &&
        (e.length === 0
          ? (0, v.jsx)(`p`, { children: t(`لسه مفيش أعضاء في الفريق.`) })
          : (0, v.jsx)(`ul`, {
              className: `client-manager-members`,
              children: e.map((e) => {
                let r = n.includes(e.email.toLowerCase()),
                  siteManager = e.role === `admin`;
                return (0, v.jsxs)(
                  `li`,
                  {
                    children: [
                      (0, v.jsxs)(`div`, {
                        children: [
                          (0, v.jsx)(`strong`, { children: e.name }),
                          (0, v.jsx)(`small`, {
                            dir: `ltr`,
                            children: e.email,
                          }),
                        ],
                      }),
                      (0, v.jsx)(`span`, {
                        children: t(
                          siteManager
                            ? `مدير الموقع`
                            : r
                              ? `مدير العملاء`
                              : `عضو الفريق`,
                        ),
                      }),
                      !siteManager &&
                        (0, v.jsx)(`button`, {
                          type: `button`,
                          className: r ? `button secondary` : `button primary`,
                          disabled: !!i,
                          onClick: () => void p(e, !r),
                          children: t(
                            i === e.email
                              ? `جاري الحفظ…`
                              : r
                                ? `إلغاء صلاحية الإدارة`
                                : `تعيين مدير`,
                          ),
                        }),
                    ],
                  },
                  e.email,
                );
              }),
            })),
    ],
  });
}
var M = `id, assignee_email, name, phone, request, interest, interest_reason, last_contact_on, follow_up_on, preferred_city, preferred_district, preferred_kind, max_budget, min_area, pipeline_stage`,
  N = {
    name: ``,
    phone: ``,
    request: ``,
    interest: ``,
    interest_reason: ``,
    last_contact_on: null,
    follow_up_on: null,
    preferred_city:null,
    preferred_district:null,
    preferred_kind:null,
    max_budget:null,
    min_area:null,
    pipeline_stage:"new",
  };
const clientThemeKey = "house-gate-theme";

function readClientTheme() {
  try {
    return localStorage.getItem(clientThemeKey) === "dark" ? "dark" : "light";
  } catch {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }
}

function useClientTheme() {
  const [theme, setTheme] = m.useState(readClientTheme);

  m.useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  m.useEffect(() => {
    const sync = (event) => {
      if (event.key === clientThemeKey || event.key === null)
        setTheme(readClientTheme());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(clientThemeKey, next);
    } catch {}
  }

  return { theme, toggleTheme };
}

function ClientThemeButton({ theme, toggleTheme, translate }) {
  const dark = theme === "dark";
  const label = translate(dark ? "الوضع الفاتح" : "الوضع الغامق");
  const icon = dark
    ? [
        v.jsx("circle", { cx: 12, cy: 12, r: 4 }, "sun"),
        v.jsx(
          "path",
          {
            d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11 1.5 1.5m0-14-1.5 1.5m-11 11L5 19",
          },
          "rays",
        ),
      ]
    : v.jsx("path", {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
      });
  return v.jsx("button", {
    type: "button",
    className: "workspace-back client-theme-button",
    onClick: toggleTheme,
    "aria-label": label,
    title: label,
    children: v.jsx("svg", {
      width: 19,
      height: 19,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: icon,
    }),
  });
}

const projectKinds = ["شقة","دوبلكس","فيلا","تاون هاوس","أرض","محل","مكتب","عمارة","بيت","روف","أخرى"];
function matchPrice(property) {
  return property.price ?? property.cashPrice ?? property.installmentPrice ?? null;
}
function matchingProperties(client, properties) {
  return properties.filter(property => {
    if (property.status !== "available") return false;
    const price = matchPrice(property);
    return (!client.preferred_city || property.city === client.preferred_city)
      && (!client.preferred_district || property.district === client.preferred_district)
      && (!client.preferred_kind || property.kind === client.preferred_kind)
      && (!client.min_area || property.area >= client.min_area)
      && (!client.max_budget || (price !== null && price <= client.max_budget));
  }).sort((a,b) => (matchPrice(a) ?? Infinity) - (matchPrice(b) ?? Infinity) || b.area - a.area);
}
const hgEl=m.createElement;
function hgText(ar,en){return document.documentElement.lang.startsWith('ar')?ar:en}
function HgDialog({title,close,busy,wide,children}){
  const ref=m.useRef(null), H=hgEl;
  m.useEffect(()=>{
    const el=ref.current;
    el.showModal();
    return ()=>el.close();
  },[]);
  return H('dialog',{ref,className:'hgPeek'+(wide?' wide':''),'aria-label':title,
    onCancel:e=>{e.preventDefault();if(!busy)close()}},
    H('header',null,H('strong',null,title),H('button',{type:'button',disabled:busy,onClick:close,'aria-label':hgText('إغلاق','Close')},'×')),
    H('section',null,children));
}
function ClientDelete({client,onDeleted}){
  const H=hgEl,T=hgText,[open,show]=m.useState(false),[busy,wait]=m.useState(false),[error,fail]=m.useState('');
  const title=T('حذف العميل','Delete client');
  async function remove(){
    if(busy||!client.id)return;
    wait(true);fail('');
    try{
      const {data,error}=await u.from('housegate_clients').delete().eq('id',client.id).eq('assignee_email',client.assignee_email).select('id').single();
      if(error||data?.id!==client.id)throw error;
      show(false);onDeleted(client.id);
    }catch(err){
      fail(err?.code==='23503'?T('في سجلات مرتبطة بالعميل بتمنع حذفه.','Linked records prevent deletion.'):
        T('تعذر تأكيد الحذف. حدّث الصفحة وراجع صلاحياتك والاتصال.','Could not confirm deletion. Refresh and check access and connection.'));
    }finally{wait(false)}
  }
  return H(m.Fragment,null,H('button',{type:'button',className:'button secondary hgDanger',onClick:()=>{fail('');show(true)}},title),
    open&&H(HgDialog,{title,busy,close:()=>show(false)},
      H('div',{className:'hgConfirm'},H('strong',{dir:'auto'},client.name),H('bdi',null,client.phone),
      H('p',null,T('متأكد إنك عايز تحذف العميل ده نهائيًا؟ مش هتقدر ترجع بياناته من هنا.','Permanently delete this client? This cannot be undone here.')),
      error&&H('p',{role:'alert'},error),
      H('div',{className:'hgTools'},H('button',{type:'button',className:'button secondary',disabled:busy,onClick:()=>show(false)},T('إلغاء','Cancel')),
      H('button',{type:'button',className:'button hgRemove',disabled:busy,onClick:remove},busy?T('جاري الحذف…','Deleting…'):T('تأكيد الحذف','Confirm deletion'))))));
}
function MatchList({matches,t}){
  const H=hgEl,T=hgText,[ids,set]=m.useState([]),[view,open]=m.useState(null);
  const chosen=matches.filter(p=>ids.includes(p.id)), compare=view==='compare';
  const units=compare?chosen:matches.filter(p=>p===view);
  const money=n=>n==null||n===''?null:Number(n).toLocaleString('en-US')+' '+T('ج.م','EGP');
  const place=p=>[p.city,p.district].filter(Boolean).map(x=>t(x)).join(' · ');
  const rows=[
    [T('الموقع','Location'),place],[T('النوع','Type'),p=>p.kind&&t(p.kind)],
    [T('السعر','Price'),p=>money(p.price)],[T('الكاش','Cash'),p=>money(p.cashPrice)],
    [T('التقسيط','Installments'),p=>money(p.installmentPrice)],
    [T('الأنظمة','Plans'),p=>p.installmentPlans?.map(a=>a.months+T(' شهر • ',' months • ')+money(a.price)).join('\n')],
    [T('السداد','Payment'),p=>p.paymentTerms],[T('الصيانة','Service fees'),p=>money(p.serviceFees)],
    [T('المساحة','Area'),p=>p.area&&p.area+T(' م²',' m²')],
    [T('غرف النوم','Bedrooms'),p=>p.bedrooms],[T('الحمامات','Bathrooms'),p=>p.bathrooms],
    [T('الدور','Floor'),p=>p.floor],[T('التشطيب','Finishing'),p=>p.finishing],
    [T('المميزات','Features'),p=>Array.isArray(p.features)?p.features.join(' • '):p.features],
    [T('ملاحظات','Notes'),p=>p.notes],
    [T('الصور','Photos'),p=>/^https:\/\//i.test(p.driveUrl||'')?H('a',{href:p.driveUrl,target:'_blank',rel:'noopener noreferrer'},T('فتح الصور','View photos')):null]
  ];
  const action=T('مقارنة','Compare');
  return H('div',{className:'hgMatches'},
    H('div',{className:'hgTools'},H('button',{type:'button',className:'button primary',disabled:chosen.length<2,onClick:()=>open('compare')},action+' ('+chosen.length+')'),
      chosen.length?H('button',{type:'button',className:'button secondary',onClick:()=>set([])},T('مسح الاختيار','Clear selection')):H('small',null,T('اختار عقارين أو أكتر','Select two or more'))),
    ...matches.map(p=>H('div',{className:'hgOption',key:p.id},
      H('label',null,H('input',{type:'checkbox','aria-label':action+' '+(p.code||p.title),checked:ids.includes(p.id),onChange:()=>set(old=>old.includes(p.id)?old.filter(x=>x!==p.id):[...old,p.id])})),
      H('button',{type:'button',onClick:()=>open(p)},H('strong',{dir:'auto'},p.title),H('bdi',null,p.code),
        H('span',null,[place(p),p.kind&&t(p.kind),p.area&&p.area+T(' م²',' m²')].filter(Boolean).join(' · ')),
        H('b',null,money(matchPrice(p))||'—'),H('small',null,T('عرض التفاصيل','View details'))))),
    units.length>0&&H(HgDialog,{title:compare?T('مقارنة العقارات','Compare properties'):T('تفاصيل العقار','Property details'),wide:compare,close:()=>open(null)},
      !compare ? H('div',{className:'hgUnit'},
        H('div',{className:'hgUnitTitle'},H('bdi',null,view.code),H('strong',{dir:'auto'},view.title)),
        ...rows.map(([label,get])=>{
          const value=get(view);
          if(value==null||value==='')return null;
          return H('div',{className:'hgUnitRow',key:label},
            H('span',null,label),H('div',null,H('bdi',null,value)));
        })
      ) : H('table',null,H('thead',null,H('tr',null,H('th',null,T('العقار','Property')),...units.map(p=>H('th',{key:p.id,scope:'col'},H('bdi',null,p.code),H('div',{dir:'auto'},p.title))))),
        H('tbody',null,...rows.map(([label,get])=>{
          const values=units.map(get);
          return values.some(x=>x!=null&&x!=='')?H('tr',{key:label},H('th',{scope:'row'},label),...values.map((x,i)=>H('td',{key:units[i].id},x==null||x===''?'—':x))):null;
        })))));
}
const hgStyle=document.createElement('style');
hgStyle.textContent=`
.hgTools,.hgOption,.hgPeek header{display:flex;align-items:center;gap:10px}
.hgTools{flex-wrap:wrap;padding:10px 0}
.hgTools button:disabled{opacity:.5;cursor:default}
.hgOption{gap:0;background:var(--panel);border:1px solid var(--line);border-radius:13px;margin-block:8px}
.hgOption:hover,.hgOption:has(:checked){border-color:var(--accent);background:var(--tint)}
.hgOption label{display:grid;place-items:center;min-width:44px;align-self:stretch;cursor:pointer}
.hgOption input[type=checkbox]{width:19px;height:19px;min-height:0;padding:0;margin:0;accent-color:var(--accent);cursor:pointer;appearance:auto}
.hgOption button,.hgPeek header button{background:none;border:0;color:inherit;font:inherit;cursor:pointer}
.hgOption button{display:flex;flex:1;min-width:0;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px 10px;text-align:start;padding:12px;padding-inline-start:0;overflow-wrap:anywhere}
.hgOption span{width:100%;color:var(--sub);font-size:.9em}
.hgOption b,.hgOption small,.hgPeek a{color:var(--accent)}
dialog.hgPeek{margin:auto;position:fixed;inset:0;width:min(450px,94vw);max-width:94vw;max-height:88dvh;background:var(--panel);color:var(--text);padding:0;border:none;border-radius:18px;box-shadow:0 16px 70px #0004;overflow:hidden}
dialog.hgPeek.wide{width:min(960px,95vw)}
.hgPeek::backdrop{background:#071923aa}
.hgPeek header{background:#10313c;color:white;justify-content:space-between;padding:8px 16px}
.hgPeek header button{font-size:25px;width:42px;height:42px}
.hgPeek section{overflow:auto;max-height:calc(88dvh - 60px);overscroll-behavior:contain;padding:0}
dialog.hgPeek .hgUnit{display:block;width:100%;min-width:0;text-align:start;white-space:normal;overflow-wrap:anywhere}
.hgUnitTitle{display:grid;gap:4px;padding:16px;background:var(--tint);border-bottom:1px solid var(--line)}
.hgUnitTitle bdi{color:var(--accent);font-size:14px;font-weight:700}
.hgUnitTitle strong{font-size:17px;line-height:1.55}
.hgUnitRow{display:grid;grid-template-columns:minmax(0,34%) minmax(0,1fr);gap:12px;align-items:baseline;padding:11px 16px;font-size:14px;line-height:1.6}
.hgUnitRow+.hgUnitRow{border-top:1px solid var(--line)}
.hgUnitRow>span{color:var(--sub)}
.hgUnitRow>div{text-align:end;font-weight:600;white-space:pre-line;min-width:0}
.hgUnitRow bdi{white-space:pre-line;overflow-wrap:anywhere}
.hgUnitRow a{display:inline-block;text-decoration:underline}
.hgPeek table{min-width:0;width:100%;border-collapse:separate;border-spacing:0;font-size:14px;line-height:1.6}
.hgPeek th,.hgPeek td{text-align:start;vertical-align:top;padding:12px;border-block-end:1px solid var(--line);white-space:pre-line;overflow-wrap:anywhere;background:var(--panel)}
.hgPeek th:first-child{width:92px;min-width:82px;background:var(--tint);position:sticky;inset-inline-start:0;z-index:1}
.hgPeek thead th{position:sticky;top:0;z-index:2;color:var(--accent)}
.hgPeek thead th:first-child{z-index:3}
.hgPeek.wide td{min-width:clamp(122px,32vw,205px)}
.hgConfirm{padding:18px}.hgConfirm bdi{display:block}
.button.hgDanger,.hgConfirm [role=alert]{color:light-dark(#ac2929,#ff9898)}
.button.hgRemove{color:white;background:#ad3030}
`;
document.head.append(hgStyle);

function ClientMatches({client, inventory, translate:t}) {
  const configured = client.preferred_city || client.preferred_district || client.preferred_kind || client.min_area || client.max_budget;
  const matches = configured && inventory.properties ? matchingProperties(client, inventory.properties) : [];
  let content = !configured ? t("سجّل مواصفات العميل عشان تظهر العقارات المناسبة.")
    : inventory.error ? t("تعذّر تحميل العقارات المتاحة.")
    : !inventory.properties ? t("جاري التحميل…")
    : !matches.length ? t("مفيش عقارات متاحة مطابقة للمواصفات.")
    : v.jsx(MatchList,{matches,t});
  return v.jsxs("details",{className:"workspace-fold",children:[v.jsx("summary",{children:t("عقارات مناسبة")}),content]});
}
function positivePreference(field, max) {
  const cleaned = field.value.trim().replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15)).replace(/[٬،]/g,",");
  if (!cleaned) return null;
  if (!/^\d+$|^\d{1,3}(?:,\d{3})+$/.test(cleaned)) return undefined;
  const value = Number(cleaned.replaceAll(",",""));
  return Number.isSafeInteger(value) && value > 0 && value <= max ? value : undefined;
}
function ClientPreferences({client, locations, update, t}) {
  const cities = [...new Set([...locations.map(place=>place.city),client.preferred_city].filter(Boolean))];
  const districts = [...new Set([...locations.filter(place=>place.city===client.preferred_city)
    .map(place=>place.district),client.preferred_district].filter(Boolean))];
  function select(label,name,options,change) {
    return v.jsxs("label",{children:[t(label),v.jsxs("select",{
      name,value:client[name] ?? "",disabled:name==="preferred_district" && !client.preferred_city,
      onChange:event=>change(event.target.value),children:[
        v.jsx("option",{value:"",children:t("أي اختيار")}),
        ...options.map(value=>v.jsx("option",{value,children:t(value)},value)),
      ],
    })]});
  }
  function number(label,name) {
    return v.jsxs("label",{children:[t(label),v.jsx("input",{
      name,inputMode:"numeric",dir:"ltr",maxLength:22,value:client[name] ?? "",
      onChange:event=>{event.target.setCustomValidity("");update({[name]:event.target.value});},
    })]});
  }
  return v.jsxs("details",{className:"workspace-fold client-preferences",children:[
    v.jsx("summary",{children:t("مواصفات العقار المطلوب")}),
    v.jsxs("div",{className:"client-fields",children:[
      select("المدينة","preferred_city",cities,value=>update({preferred_city:value,preferred_district:""})),
      select("المنطقة","preferred_district",districts,value=>update({preferred_district:value})),
      select("نوع العقار","preferred_kind",projectKinds,value=>update({preferred_kind:value})),
      number("أقصى ميزانية (ج.م)","max_budget"),
      number("أقل مساحة (م²)","min_area"),
    ]}),
  ]});
}

function ClientFollowup({client,translate,onSaved}) {
  const ar=document.documentElement.lang!=='en',tr=(a,b)=>ar?a:b;
  const [open,setOpen]=m.useState(false),[outcome,setOutcome]=m.useState('contacted'),[next,setNext]=m.useState(client.follow_up_on||''),[notes,setNotes]=m.useState(''),[rows,setRows]=m.useState([]),[busy,setBusy]=m.useState(false),[error,setError]=m.useState(''),[reload,setReload]=m.useState(0),[requestId,setRequestId]=m.useState(()=>crypto.randomUUID());
  const outcomes=[['no_answer',tr('لم يرد','No answer')],['contacted',tr('تم التواصل','Contacted')],['interested',tr('مهتم','Interested')],['viewing',tr('معاينة','Viewing')],['not_interested',tr('غير مهتم','Not interested')],['sold',tr('تم البيع','Sold')]];
  m.useEffect(()=>{if(!open)return;let active=true;u.rpc('housegate_client_followups_v1',{selected_client:client.id}).then(({data,error})=>{if(active){if(error)setError(error.message);else setRows(data||[]);}});return()=>{active=false;};},[open,client.id,reload]);
  const submit=async()=>{setBusy(true);setError('');try{const {data,error}=await u.rpc('housegate_record_followup_v1',{payload:{id:requestId,client_id:client.id,outcome,next_on:['sold','not_interested'].includes(outcome)?null:next||null,notes}});if(error)throw error;onSaved(data);setNotes('');setRequestId(crypto.randomUUID());setReload(x=>x+1);}catch(e){setError(e.message||String(e));}finally{setBusy(false);}};
  return v.jsxs('div',{className:'client-followup',children:[v.jsx('button',{type:'button',className:'button secondary',onClick:()=>setOpen(x=>!x),children:tr('تسجيل متابعة / السجل','Record follow-up / history')}),open&&v.jsxs('div',{style:{display:'grid',gap:8,marginTop:8},children:[v.jsxs('label',{children:[tr('نتيجة المتابعة','Outcome'),v.jsx('select',{value:outcome,onChange:e=>setOutcome(e.target.value),children:outcomes.map(([key,label])=>v.jsx('option',{value:key,children:label},key))})]}),v.jsxs('label',{children:[tr('المتابعة القادمة','Next follow-up'),v.jsx('input',{type:'date',min:followUpDate.format(new Date()),value:next,onChange:e=>setNext(e.target.value)})]}),v.jsxs('label',{children:[tr('ملاحظات','Notes'),v.jsx('textarea',{value:notes,maxLength:2000,onChange:e=>setNotes(e.target.value)})]}),v.jsx('button',{type:'button',className:'button primary',disabled:busy||(!next&&!['sold','not_interested'].includes(outcome)),onClick:submit,children:busy?tr('جاري الحفظ','Saving'):tr('حفظ المتابعة','Save follow-up')}),error&&v.jsx('p',{role:'alert',children:error}),v.jsx('h4',{children:tr('سجل المتابعات','Follow-up history')}),...rows.map(r=>v.jsxs('div',{style:{borderTop:'1px solid currentColor',paddingTop:8},children:[v.jsx('strong',{children:r.actor_name}), ' · ',new Date(r.occurred_at).toLocaleString(ar?'ar-EG':'en-GB',{timeZone:'Africa/Cairo'}),' · ',outcomes.find(([k])=>k===r.outcome)?.[1]||r.outcome,v.jsx('p',{children:r.notes||''})]},r.id))]})]});
}

function ClientRecord({ client, inventory, assignee, dateFormat, translate, edit, onSaved, onDeleted }) {
  const [expanded, setExpanded] = m.useState(false);
  const {
    name,
    interest,
    phone,
    request,
    interest_reason,
    last_contact_on,
    follow_up_on,
  } = client;
  const facts = [
    [translate("مرحلة العميل"), translate(clientStages[client.pipeline_stage] ?? clientStages.new)],
    [translate("الموظف المسؤول"), assignee],
    [translate("سبب التقييم"), interest_reason],
    [
      translate("آخر متابعة"),
      last_contact_on && dateFormat.format(new Date(last_contact_on)),
    ],
    [
      translate("ميعاد المتابعة الجاية"),
      follow_up_on && dateFormat.format(new Date(follow_up_on)),
    ],
  ].filter(([, value]) => value);

  return v.jsx("li", {
    className: "client-card client-record",
    children: v.jsxs("details", {
      onToggle:event=>setExpanded(event.currentTarget.open),
      children: [
        v.jsxs("summary", {
          className: "client-record-summary",
          children: [
            v.jsx("span", {
              className: "client-record-name",
              dir: "auto",
              children: name,
            }),
            v.jsxs("span", {
              className: "client-record-interest",
              children: [
                v.jsx("span", {
                  className: "sr-only",
                  children: translate("درجة الاهتمام") + " ",
                }),
                interest == null
                  ? translate("في انتظار التقييم")
                  : v.jsx("bdi", { dir: "ltr", children: interest + "%" }),
              ],
            }),
            v.jsx("svg", {
              className: "client-record-chevron",
              width: 16,
              height: 16,
              viewBox: "0 0 16 16",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              "aria-hidden": "true",
              children: v.jsx("path", { d: "m4 6 4 4 4-4" }),
            }),
          ],
        }),
        v.jsxs("div", {
          className: "client-record-details",
          children: [
            v.jsxs("div", {
              className: "client-card-title",
              children: [
                phone &&
                  v.jsx("a", {
                    href: "tel:" + phone.replace(/[^+\d]/g, ""),
                    dir: "ltr",
                    className: "client-phone",
                    children: phone,
                  }),
                v.jsx("button", {
                  type: "button",
                  className: "button secondary client-record-edit",
                  onClick: () => edit(client),
                  children: translate("تعديل"),
                }),
                v.jsx(ClientDelete,{client,onDeleted}),
              ],
            }),
            request && v.jsx("p", { dir: "auto", children: request }),
            expanded && v.jsx(ClientMatches,{client,inventory,translate}),
            expanded && v.jsx(ClientFollowup,{client,translate,onSaved}),
            facts.length > 0 &&
              v.jsx("dl", {
                children: facts.map(([label, value]) =>
                  v.jsxs(
                    "div",
                    {
                      children: [
                        v.jsx("dt", { children: label }),
                        v.jsx("dd", { dir: "auto", children: value }),
                      ],
                    },
                    label,
                  ),
                ),
              }),
          ],
        }),
      ],
    }),
  });
}

const followUpDate = new Intl.DateTimeFormat("sv-SE", {timeZone:"Africa/Cairo"});
function dueClientFollowUps(clients, today) {
  return clients.filter(client => client.follow_up_on && client.follow_up_on <= today && !["sold","lost"].includes(client.pipeline_stage))
    .sort((first, second) => first.follow_up_on.localeCompare(second.follow_up_on)
      || (second.interest ?? -1) - (first.interest ?? -1));
}
function VisitDesk({clients,own,email,inventory,lang,refresh,today,manager,members}){
 const H=m.createElement,T=(ar,en)=>lang==='ar'?ar:en;
 const [vis,setVis]=m.useState([]),[message,msg]=m.useState(''),[busy,lock]=m.useState(false),[reload,again]=m.useState(0),[filter,choose]=m.useState('scheduled'),[editing,edit]=m.useState(null);
 const fmt=t=>new Date(t).toLocaleString(lang==='ar'?'ar-EG':'en-GB',{timeZone:'Africa/Cairo',dateStyle:'medium',timeStyle:'short'});
 const states={scheduled:T('مجدولة','Scheduled'),done:T('تمت','Completed'),cancelled:T('ألغيت','Cancelled'),missed:T('لم يحضر','No show')};
 const action=(label,fn,main=false)=>H('button',{type:'button',className:'button '+(main?'primary':'secondary'),disabled:busy,onClick:fn},label);
 m.useEffect(()=>{let ok=true;const read=async()=>{if(document.hidden)return;const {data,error}=await u.rpc('housegate_operations_v1',{payload:{op:'list'}});if(ok){if(error)msg(T('تعذر تحميل المعاينات','Visits unavailable'));else setVis(data||[])}};read();const timer=setInterval(read,60000);return()=>{ok=false;clearInterval(timer)}},[reload,email]);
 const write=async(payload,form)=>{lock(true);msg('');try{const {error}=await u.rpc('housegate_operations_v1',{payload});if(error)throw error;form?.reset();edit(null);again(x=>x+1);refresh();msg(T('تم الحفظ','Saved'))}catch(e){msg(T('راجع الموعد وحالة العميل. اختار وقت مستقبلي غير محجوز.','Check the client status and choose a free future time.')+' '+e.message)}finally{lock(false)}};
 const alerts=own.filter(c=>!['sold','lost'].includes(c.pipeline_stage)&&(c.follow_up_on&&c.follow_up_on<=today||c.pipeline_stage==='new'&&!c.last_contact_on)).map(c=>[c.name,c.follow_up_on&&c.follow_up_on<=today?c.follow_up_on:T('عميل جديد','New client')]);
 const mine=vis.filter(x=>x.email===email&&x.outcome==='scheduled'&&followUpDate.format(new Date(x.at))<=today);
 const count=alerts.length+mine.length;
 const notice=m.useRef('');
 const [notify,setNotify]=m.useState(false);
 m.useEffect(()=>{const sig=JSON.stringify([alerts,mine.map(x=>x.id)]);if(notify&&notice.current&&notice.current!==sig&&count&&window.Notification?.permission==='granted'){try{new Notification('House Gate',{body:T('لديك تنبيهات جديدة في قسم العملاء','New alerts in Clients'),tag:'hg-team-reminder'})}catch{setNotify(false)}}notice.current=sig},[alerts,mine,notify]);
 const available=clients.filter(c=>!['sold','lost'].includes(c.pipeline_stage));
 const visible=vis.filter(x=>!filter||x.outcome===filter);
 const options=Object.entries(states).map(([k,v])=>H('option',{key:k,value:k},v));
 const [panel,setPanel]=m.useState('');
 const bell=T('تنبيهاتي','My alerts'), calendar=T('جدول المعاينات','Viewing calendar');
 const shortcut=(id,emoji,label,num)=>H('button',{className:'hg-shortcut',type:'button',title:label,'aria-label':label+' · '+num,'aria-controls':'hg-'+id,'aria-expanded':panel===id,onClick:()=>setPanel(old=>old===id?'':id)},H('span',{'aria-hidden':true},emoji),num>0&&H('b',{'aria-hidden':true},num>99?'99+':num));
 return H(m.Fragment,null,
 H('div',{className:'hg-shortcuts'},shortcut('alerts','🔔',bell,count),shortcut('visits','📅',calendar,vis.filter(x=>x.outcome==='scheduled').length)),
 H('section',{className:'hgbox hg-desk',id:'hg-alerts',hidden:panel!=='alerts','aria-label':bell},H('strong',null,bell+' · '+count),window.Notification&&action(notify?T('إيقاف إشعارات الجلسة','Mute session alerts'):T('تفعيل إشعارات المتصفح أثناء فتح العملاء','Enable browser alerts while Clients is open'),async()=>{if(notify){setNotify(false);return}try{const granted=await Notification.requestPermission();setNotify(granted==='granted');if(granted!=='granted')alert(T('الإشعارات غير متاحة','Notifications unavailable'))}catch{alert(T('الإشعارات غير متاحة','Notifications unavailable'))}}),count?H('ul',null,...[...alerts,...mine.map(x=>[x.client,x.place+' · '+fmt(x.at)])].map(([a,b],i)=>H('li',{key:i},a+' · '+b))):T('مفيش تنبيهات','No alerts')),
 H('section',{className:'hgbox hg-desk',id:'hg-visits',hidden:panel!=='visits','aria-label':calendar},H('strong',null,calendar),
 H('small',null,T('توقيت القاهرة','Cairo time')),H('form',{className:'hgline',onSubmit:e=>{e.preventDefault();write({op:'book',...Object.fromEntries(new FormData(e.currentTarget))},e.currentTarget)}},
 H('label',null,T('العميل','Client'),H('select',{name:'client',required:true},H('option',{value:''},'—'),...available.map(c=>H('option',{key:c.id,value:c.id},c.name+' · '+(c.phone||"").slice(-4))))),
 H('label',null,T('العقار أو المكان','Property or place'),H('input',{name:'place',list:'hgplaces',maxLength:180,required:true})),H('datalist',{id:'hgplaces'},...(inventory.properties||[]).map(r=>H('option',{key:r.id,value:r.code+' · '+r.title}))),
 H('label',null,T('الموعد','Date and time'),H('input',{name:'time',type:'datetime-local',required:true,min:today+'T00:00'})),
 H('button',{className:'button primary',disabled:busy},T('حجز معاينة','Book viewing'))),
 H('p',{role:'status'},message),H('select',{'aria-label':T('حالة المعاينة','Visit status'),value:filter,onChange:e=>choose(e.target.value)},H('option',{value:''},T('الكل','All')),...options),
 !visible.length&&H('p',null,T('لا توجد مواعيد','No appointments')),
 ...visible.map(x=>H('article',{className:'hgvisit',key:x.id},H('b',null,fmt(x.at)+' · '+x.client),H('div',null,x.place+' · '+states[x.outcome]+(manager?' · '+(members.find(y=>y.email===x.email)?.name||x.email):'')),x.result,x.outcome==='scheduled'&&(editing!==x.id?action(T('تسجيل النتيجة','Record result'),()=>edit(x.id)):H('form',{className:'hgline',onSubmit:e=>{e.preventDefault();write({op:'finish',id:x.id,client:x.client_id,...Object.fromEntries(new FormData(e.currentTarget))})}},H('select',{name:'outcome'},...options.slice(1)),H('input',{name:'result',maxLength:900,placeholder:T('ملاحظات','Notes')}),H('button',{className:'button primary',disabled:busy},T('حفظ','Save')),action(T('رجوع','Back'),()=>edit(null))))))));
}

async function loadClients(signal){
 const all=[];
 for(let i=0;;i+=500){
 const page=await u.from('housegate_clients').select(M).order('created_at',{ascending:false}).order('id').range(i,i+499).abortSignal(signal);
 if(page.error)return page;all.push(...page.data);if(page.data.length<500)return {data:all};
 }
}
function P({ user: e, members: a, initialLanguage: s, back: f, signOut: p, inventoryRequest, initialLocations = [] }) {
  const [inventory, setInventory] = m.useState({});const [crmTick,tickCRM]=m.useState(0);

  const clientTheme = useClientTheme();
  let { language: h, toggleLanguage: g } = d(s),
    _ = r(h),
    [y, b] = (0, m.useState)(`followups`),
    [dueFilter, setDueFilter] = m.useState("all"),
    [stageFilter, setStageFilter] = m.useState(""),
    [today, setToday] = m.useState(() => followUpDate.format(new Date())),
    [S, C] = (0, m.useState)(),
    [w, T] = (0, m.useState)(!1),
    [E, D] = (0, m.useState)(),
    [O, k] = (0, m.useState)(!1),
    [P, F] = (0, m.useState)(!1),
    [I, L] = (0, m.useState)(0),
    R = (0, m.useRef)(null),
    z = !!E;
  ((0, m.useEffect)(() => {
    let e = new AbortController();
    async function t() {
      let [t, n] = await Promise.all([
        u.rpc(`housegate_crm_access_v1`).abortSignal(e.signal),
        loadClients(e.signal),
      ]);
      if (!e.signal.aborted) {
        if (t.error || n.error || !t.data) {
          T(!0);
          return;
        }
        (T(!1), C({ clients: n.data, manager: t.data === `manager` }));
      }
    }
    return (
      T(!1),
      t().catch(() => {
        e.signal.aborted || T(!0);
      }),
      () => e.abort()
    );
  }, [I, e.email,crmTick]),
    (0, m.useEffect)(() => {
      R.current?.focus();
    }, [E?.id, z]));
  m.useEffect(() => {
    if (!inventoryRequest) return;
    const controller = new AbortController();
    const {signal} = controller;
    setInventory(current => ({locations:current.locations}));
    inventoryRequest({signal}).then(response => {
      if (!response.ok) throw new Error("Inventory unavailable");
      return response.json();
    }).then(snapshot => {
      if (!signal.aborted) setInventory({properties:snapshot.properties,locations:snapshot.locations});
    }).catch(() => {
      if (!signal.aborted) setInventory(current => ({locations:current.locations,error:true}));
    });
    return () => controller.abort();
  }, [I, e.email, inventoryRequest]);
  m.useEffect(() => {
    const update = () => setToday(followUpDate.format(new Date()));
    const timer = window.setInterval(update, 60_000);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);
  const followups = y === "followups";
  const [keyword,setKeyword]=m.useState(''),[limit,showMore]=m.useState(50);
  m.useEffect(()=>{showMore(50)},[y,keyword,stageFilter,dueFilter]);
  m.useEffect(()=>{if(!S||z)return;const timer=setInterval(()=>{if(!document.hidden)tickCRM(n=>n+1)},90000);return()=>clearInterval(timer)},[!!S,z]);
  const ownClients = S?.clients.filter(client => client.assignee_email === e.email.trim().toLowerCase()) ?? [];
  const due = dueClientFollowUps(ownClients, today);
  const dueToday = due.filter(client => client.follow_up_on === today).length;
  let B = e.email.trim().toLowerCase(),
    V = S?.manager && y === `team`,
    H = e.canManageTeam === !0 && S?.manager && y === `permissions`,
    U = S?.manager && y === `campaigns`,
    W = !H && !U,
    G = (followups
      ? due.filter(client => dueFilter === "all" || (dueFilter === "today" && client.follow_up_on === today)
        || (dueFilter === "overdue" && client.follow_up_on < today))
      : (V ? S.clients : ownClients).filter(client=>!stageFilter || (client.pipeline_stage ?? "new") === stageFilter)).filter(c=>!keyword||followups||[c.name,c.phone,c.request].join(" ").toLowerCase().includes(keyword.toLowerCase())),
    K = new Intl.DateTimeFormat(h === `ar` ? `ar-EG` : `en-GB`, {
      dateStyle: `medium`,
      timeZone: `UTC`,
    });
  function q(e) {
    (k(!1), D(e ? { ...e, interest: e.interest?.toString() ?? `` } : N));
  }
  function J(e) {
    D(
      (t) =>
        t && {
          ...t,
          name: t.name || e.name,
          phone: t.phone || e.phone,
          request: e.request || t.request,
          interest: e.interest === null ? t.interest : String(e.interest),
          interest_reason:
            e.interest === null && t.interest !== ``
              ? t.interest_reason
              : e.reason || t.interest_reason,
        },
    );
  }
  async function Y(e) {
    if ((e.preventDefault(), !E || P)) return;
    const form = e.currentTarget;
    const budget = positivePreference(form.elements.max_budget, 1e12);
    const area = positivePreference(form.elements.min_area, 1e7);
    if (budget === undefined || area === undefined) {
      const invalid = budget === undefined ? form.elements.max_budget : form.elements.min_area;
      invalid.closest("details").open = true;
      invalid.setCustomValidity(_("اكتب مبلغ أو مساحة صحيحة أكبر من صفر."));
      invalid.reportValidity();
      return;
    }
    (F(!0), k(!1));
    let t = {
      name: E.name.trim(),
      phone: E.phone
        .trim()
        .replace(/[٠-٩۰-۹]/g, (e) =>
          `٠١٢٣٤٥٦٧٨٩`.includes(e)
            ? String(`٠١٢٣٤٥٦٧٨٩`.indexOf(e))
            : String(`۰۱۲۳۴۵۶۷۸۹`.indexOf(e)),
        ),
      request: E.request.trim(),
      interest: E.interest === `` ? null : Number(E.interest),
      interest_reason: E.interest_reason.trim(),
      last_contact_on: E.last_contact_on || null,
      follow_up_on: E.follow_up_on || null,
      preferred_city: E.preferred_city || null,
      preferred_district: E.preferred_city ? E.preferred_district || null : null,
      preferred_kind: E.preferred_kind || null,
      max_budget: budget,
      min_area: area,
      pipeline_stage: E.pipeline_stage ?? "new",
    };
    try {
      let e = u.from(`housegate_clients`),
        { data: n, error: r } = await (
          E.id ? e.update(t).eq(`id`, E.id) : e.insert(t)
        )
          .select(M)
          .single();
      if (r) throw r;
      (C(
        (e) =>
          e && {
            ...e,
            clients: E.id
              ? e.clients.map((e) => (e.id === n.id ? n : e))
              : [n, ...e.clients],
          },
      ),
        D(void 0));
    } catch {
      k(!0);
    } finally {
      F(!1);
    }
  }
  return (0, v.jsxs)(`main`, {
    className: `clients-page`,
    children: [
      (0, v.jsxs)(`header`, {
        className: `clients-header`,
        children: [
          (0, v.jsx)(t, {}),
          (0, v.jsxs)(`div`, {
            className: `clients-toolbar`,
            children: [
              (0, v.jsxs)(`button`, {
                className: `workspace-back`,
                type: `button`,
                onClick: f, "aria-label": _(`الرجوع للأقسام`), title: _(`الرجوع للأقسام`),
                children: [
                  (0, v.jsx)(i, { size: 16, "aria-hidden": `true` }),
                  v.jsx("span",{className:"hg-long",children:_(`الرجوع للأقسام`)}),
                ],
              }),
              (0, v.jsx)(c, { language: h, onClick: g }),
              (0, v.jsx)(ClientThemeButton, { ...clientTheme, translate: _ }),
              (0, v.jsx)(`button`, {
                type: `button`,
                className: `workspace-back`,
                onClick: p,
                "aria-label": _(`تسجيل الخروج`),
                title: _(`تسجيل الخروج`),
                children: (0, v.jsx)(o, { size: 17 }),
              }),
            ],
          }),
        ],
      }),
      (0, v.jsxs)(`div`, {
        className: `clients-content`,
        children: [
          (0, v.jsxs)(`div`, {
            className: `clients-heading`,
            children: [
          W && S && !E && v.jsx(VisitDesk,{clients:S.clients,own:ownClients,email:B,inventory,lang:h,refresh:()=>tickCRM(n=>n+1),today,manager:S.manager,members:a}),

              (0, v.jsxs)(`div`, { className:"hg-client-title",
                children: [
                  (0, v.jsx)(`span`, { children: e.name }),
                  (0, v.jsx)(`h1`, { children: _(`العملاء`) }),
                ],
              }),
              S &&
                !E &&
                W &&
                (0, v.jsxs)(`div`, {
                  className: `clients-toolbar`,
                  children: [
                    (0, v.jsx)(`button`, {
                      type: `button`,
                      className: `button secondary`,
                      onClick: () => L((e) => e + 1),
                      "aria-label":h==="ar"?"تحديث":"Refresh", title:h==="ar"?"تحديث":"Refresh",
                      children:v.jsx("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:v.jsx("path",{d:"M21 4v6h-6 M20.7 10A9 9 0 1 0 20 17"})}),
                    }),
                    (0, v.jsxs)(`button`, {
                      type: `button`,
                      className: `button primary`,
                      onClick: () => q(),
                      children: [(0, v.jsx)(l, { size: 18 }), _(`إضافة عميل`)],
                    }),
                  ],
                }),
            ],
          }),
          S &&
            (0, v.jsxs)(`nav`, {
              "aria-label": _(`أقسام العملاء`),
              className: `client-tabs`,
              children: [
                v.jsx("button", {
                  type:"button", className:"button", "aria-pressed":followups,
                  onClick:() => {b("followups"); if (!W) L(value => value + 1);},
                  children:[v.jsx("span",{className:"hg-long",children:_("متابعات النهارده")},"long"),v.jsx("span",{className:"hg-short",children:h==="ar"?"المتابعات":"Follow-ups"},"short")],
                }),
                (0, v.jsx)(`button`, {
                  type: `button`,
                  className: `button`,
                  "aria-pressed": y === `mine`,
                  onClick: () => {
                    (b(`mine`), W || L((e) => e + 1));
                  },
                  children: _(`عملائي`),
                }),
                S.manager &&
                  (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `button`,
                    "aria-pressed": y === `team`,
                    onClick: () => {
                      (b(`team`), W || L((e) => e + 1));
                    },
                    children: _(`قسم الفريق`),
                  }),
                S.manager &&
                  (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `button`,
                    "aria-pressed": y === `campaigns`,
                    onClick: () => b(`campaigns`),
                    children: _(`الحملات الإعلانية`),
                  }),
                e.canManageTeam === !0 &&
                  S.manager &&
                  (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `button`,
                    "aria-pressed": y === `permissions`,
                    onClick: () => b(`permissions`),
                    children: _(`صلاحيات الفريق`),
                  }),
                S.manager && v.jsxs("select",{className:"hg-more","aria-label":h==="ar"?"أقسام الإدارة":"Management sections",value:["team","campaigns","permissions"].includes(y)?y:"",
                  onChange:event=>{const key=event.target.value;if(key){b(key);if(key==="team"&&!W)L(value=>value+1)}},
                  children:[v.jsx("option",{value:"",disabled:true,children:h==="ar"?"المزيد":"More"}),
                    v.jsx("option",{value:"team",children:_("قسم الفريق")}),
                    v.jsx("option",{value:"campaigns",children:_("الحملات الإعلانية")}),
                    e.canManageTeam===true && v.jsx("option",{value:"permissions",children:_("صلاحيات الفريق")})]}),
              ],
            }),
          U && (0, v.jsx)(x, { t: _ }),
          H && (0, v.jsx)(j, { members: a, t: _ }),
          W &&
            E &&
            (0, v.jsxs)(`form`, {
              className: `client-form`,
              ref: R,
              tabIndex: -1,
              onSubmit: Y,
              children: [
                (0, v.jsx)(`h2`, {
                  children: _(E.id ? `تعديل بيانات العميل` : `إضافة عميل`),
                }),
                (0, v.jsx)(A, {
                  t: _,
                  apply: J,
                  agentName:
                    e.user_metadata?.full_name || e.user_metadata?.name || "",
                  clientName: E.name || "",
                }),
                (0, v.jsxs)(`div`, {
                  className: `client-fields`,
                  children: [
                    (0, v.jsxs)(`label`, {
                      children: [
                        _(`اسم العميل`),
                        (0, v.jsx)(`input`, {
                          required: !0,
                          maxLength: 120,
                          value: E.name,
                          onChange: (e) => D({ ...E, name: e.target.value }),
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`label`, {
                      children: [
                        _(`رقم التواصل`),
                        (0, v.jsx)(`input`, {
                          required: !0,
                          type: `tel`,
                          dir: `ltr`,
                          maxLength: 35,
                          value: E.phone,
                          onChange: (e) => D({ ...E, phone: e.target.value }),
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`label`, {
                      className: `client-full-field`,
                      children: [
                        _(`طلب العميل`),
                        (0, v.jsx)(`textarea`, {
                          maxLength: 2e3,
                          value: E.request,
                          onChange: (e) => D({ ...E, request: e.target.value }),
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`label`, {
                      children: [
                        _(`درجة الاهتمام`),
                        (0, v.jsx)(`input`, {
                          type: `number`,
                          min: 0,
                          max: 100,
                          step: 1,
                          value: E.interest,
                          onChange: (e) =>
                            D({ ...E, interest: e.target.value }),
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`label`, {
                      children: [
                        _(`سبب التقييم`),
                        (0, v.jsx)(`input`, {
                          required: E.interest !== ``,
                          maxLength: 500,
                          value: E.interest_reason,
                          onChange: (e) =>
                            D({ ...E, interest_reason: e.target.value }),
                        }),
                      ],
                    }),
                    v.jsxs("label",{
                      children:[_("مرحلة العميل"),v.jsx("select",{
                        name:"pipeline_stage",value:E.pipeline_stage ?? "new",
                        onChange:event=>D(value=>({...value,pipeline_stage:event.target.value})),
                        children:Object.entries(clientStages).map(([key,label])=>v.jsx("option",{value:key,children:_(label)},key)),
                      })],
                    }),
                    (0, v.jsxs)(`label`, {
                      children: [
                        _(`آخر متابعة`),
                        (0, v.jsx)(`input`, {
                          type: `date`,
                          value: E.last_contact_on ?? ``,
                          onChange: (e) =>
                            D({ ...E, last_contact_on: e.target.value }),
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`label`, {
                      children: [
                        _(`ميعاد المتابعة الجاية`),
                        (0, v.jsx)(`input`, {
                          type: `date`,
                          value: E.follow_up_on ?? ``,
                          onChange: (e) =>
                            D({ ...E, follow_up_on: e.target.value }),
                        }),
                      ],
                    }),
                  ],
                }),
                v.jsx(ClientPreferences,{client:E,locations:inventory.locations ?? initialLocations,
                  update:patch=>D(value=>({...value,...patch})),t:_}),
                O &&
                  (0, v.jsx)(`p`, {
                    role: `alert`,
                    children: _(`حصل خطأ أثناء الحفظ.`),
                  }),
                (0, v.jsxs)(`div`, {
                  className: `clients-toolbar`,
                  children: [
                    (0, v.jsx)(`button`, {
                      className: `button primary`,
                      type: `submit`,
                      disabled: P,
                      children: _(`حفظ`),
                    }),
                    (0, v.jsx)(`button`, {
                      className: `button secondary`,
                      type: `button`,
                      disabled: P,
                      onClick: () => D(void 0),
                      children: _(`إلغاء`),
                    }),
                  ],
                }),
              ],
            }),
          W && !followups && S && !E && v.jsx('input',{type:'search',className:'hgsearch',placeholder:h==='ar'?'بحث بالاسم أو الرقم أو الطلب':'Search name, phone or request',value:keyword,onChange:event=>setKeyword(event.target.value)}),
          W && !followups && S && !E && v.jsxs("label" , {
            className:"client-stage-filter",
            children:[_("مرحلة العميل"),v.jsxs("select",{
              value:stageFilter,onChange:event=>setStageFilter(event.target.value),
              children:[v.jsx("option",{value:"",children:_("كل المراحل")}),
                ...Object.entries(clientStages).map(([key,label])=>v.jsx("option",{value:key,children:_(label)},key))],
            })],
          }),
          followups && S && !E && v.jsx("div", {
            className:"client-tabs", "aria-label":_("متابعات النهارده"),
            children:[["all","كل المتابعات المستحقة",due.length],["today","النهارده",dueToday],
              ["overdue","متأخرة",due.length - dueToday]].map(([key,label,count]) =>
                v.jsxs("button",{
                  type:"button", className:"button", "aria-pressed":dueFilter === key,
                  onClick:() => setDueFilter(key), children:[key==="all"?v.jsxs(v.Fragment,{children:[v.jsx("span",{className:"hg-long",children:_(label)}),v.jsx("span",{className:"hg-short",children:h==="ar"?"الكل":"All"})]}):_(label)," · ",count],
                },key)
              ),
          }),
          W&&!E&&G.length>limit&&v.jsx("button",{className:"button secondary",onClick:()=>showMore(n=>n+50),children:(h==="ar"?"عرض المزيد":"Show more")+" · "+(G.length-limit)}),
          W &&
            (w
              ? (0, v.jsxs)(`div`, {
                  className: `client-empty`,
                  role: `alert`,
                  children: [
                    (0, v.jsx)(`p`, {
                      children: _(`الاتصال مش متاح دلوقتي. جرّب تاني.`),
                    }),
                    (0, v.jsx)(`button`, {
                      className: `button secondary`,
                      type: `button`,
                      onClick: () => L((e) => e + 1),
                      children: _(`حاول تاني`),
                    }),
                  ],
                })
              : S
                ? G.length === 0
                  ? (0, v.jsxs)(`div`, {
                      className: `client-empty`,
                      children: [
                        (0, v.jsx)(n, { size: 32, "aria-hidden": `true` }),
                        (0, v.jsx)(`p`, {
                          children: _(followups ? "مفيش متابعات مستحقة في القائمة دي." : `لسه مفيش عملاء في القسم ده.`),
                        }),
                      ],
                    })
                  : (0, v.jsx)(`ul`, {
                      className: `client-list`,
                      children: G.slice(0,limit).map((client) =>
                        v.jsx(
                          ClientRecord,
                          {
                            client,
                            assignee: V
                              ? client.assignee_email === B
                                ? e.name
                                : (a.find(
                                    (member) =>
                                      member.email === client.assignee_email,
                                  )?.name ?? client.assignee_email)
                              : null,
                            inventory,
                            dateFormat: K,
                            translate: _,
                            edit: q,
                            onDeleted:id=>{
                              C(prev=>prev&&({...prev,clients:prev.clients.filter(c=>c.id!==id)}));
                              tickCRM(n=>n+1);
                            },
                            onSaved:updated=>C(prev=>prev&&({...prev,clients:prev.clients.map(c=>c.id===updated.id?{...c,...updated}:c)})),
                          },
                          client.id,
                        ),
                      ),
                    })
                : (0, v.jsx)(`p`, {
                    className: `client-empty`,
                    role: `status`,
                    children: _(`جاري التحميل…`),
                  })),
        ],
      }),
    ],
  });
}
export { P as default };
