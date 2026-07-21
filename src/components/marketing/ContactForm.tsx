"use client";

import { useRef, useState } from "react";
import Script from "next/script";
import {
  PRESUPUESTO_OPCIONES,
  FECHA_INICIO_OPCIONES,
  MEDIO_CONTACTO_OPCIONES,
  MINIMOS,
} from "@/lib/validation/cotizacion";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: { sitekey: string; callback: (token: string) => void }
      ) => string;
    };
  }
}

type Props = {
  tiposServicio: string[];
};

type EstadoEnvio = "idle" | "enviando" | "exito" | "error";

const INPUT_BASE =
  "mt-1.5 w-full rounded-xl border bg-background/72 px-3 py-3 text-base text-foreground shadow-sm placeholder:text-muted/70 transition focus:outline-none sm:text-sm";
const INPUT_VALIDO = "border-muted/75 focus:border-accent";
const INPUT_INVALIDO = "border-rosa focus:border-rosa-texto";
const LABEL_CLASS = "block text-sm font-medium text-foreground";

function validarCampo(nombreCampo: string, valor: string): string | null {
  const valorRecortado = valor.trim();
  switch (nombreCampo) {
    case "nombre":
      if (!valorRecortado) return "Ingresa tu nombre.";
      return valorRecortado.length < MINIMOS.nombre
        ? `Tu nombre es muy corto (mínimo ${MINIMOS.nombre} caracteres).`
        : null;
    case "telefono":
      if (!valorRecortado) return "Ingresa un teléfono de contacto.";
      return valorRecortado.length < MINIMOS.telefono
        ? `Ingresa un teléfono válido (mínimo ${MINIMOS.telefono} dígitos).`
        : null;
    case "correo":
      if (!valorRecortado) return "Ingresa tu correo.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorRecortado) ? null : "Correo inválido.";
    case "tipoServicio":
      return valor ? null : "Selecciona qué tipo de servicio buscas.";
    case "descripcionNecesidad":
      if (!valorRecortado) return "Cuéntanos qué necesitas.";
      return valorRecortado.length < MINIMOS.descripcionNecesidad
        ? `Cuéntanos un poco más sobre lo que necesitas (mínimo ${MINIMOS.descripcionNecesidad} caracteres).`
        : null;
    default:
      return null;
  }
}

export function ContactForm({ tiposServicio }: Props) {
  const [estado, setEstado] = useState<EstadoEnvio>("idle");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [erroresCampo, setErroresCampo] = useState<Record<string, string>>({});
  const [numeroConfirmacion, setNumeroConfirmacion] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const widgetRendered = useRef(false);

  function renderTurnstileWidget() {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!siteKey || !turnstileContainerRef.current || !window.turnstile || widgetRendered.current) {
      return;
    }
    widgetRendered.current = true;
    window.turnstile.render(turnstileContainerRef.current, {
      sitekey: siteKey,
      callback: (token: string) => setTurnstileToken(token),
    });
  }

  function handleBlur(
    event: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    const error = validarCampo(name, value);
    setErroresCampo((previo) => {
      const siguiente = { ...previo };
      if (error) {
        siguiente[name] = error;
      } else {
        delete siguiente[name];
      }
      return siguiente;
    });
  }

  function claseInput(nombreCampo: string) {
    return `${INPUT_BASE} ${erroresCampo[nombreCampo] ? INPUT_INVALIDO : INPUT_VALIDO}`;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      nombre: String(formData.get("nombre") ?? ""),
      empresa: String(formData.get("empresa") ?? ""),
      telefono: String(formData.get("telefono") ?? ""),
      correo: String(formData.get("correo") ?? ""),
      tipoServicio: String(formData.get("tipoServicio") ?? ""),
      descripcionNecesidad: String(formData.get("descripcionNecesidad") ?? ""),
      presupuestoAprox: String(formData.get("presupuestoAprox") ?? ""),
      fechaEstimadaInicio: String(formData.get("fechaEstimadaInicio") ?? ""),
      medioContactoPreferido: String(formData.get("medioContactoPreferido") ?? ""),
      turnstileToken,
      sitioWeb: String(formData.get("sitioWeb") ?? ""),
    };

    const camposRequeridos = ["nombre", "telefono", "correo", "tipoServicio", "descripcionNecesidad"] as const;
    const erroresDeValidacion: Record<string, string> = {};
    for (const campo of camposRequeridos) {
      const error = validarCampo(campo, payload[campo]);
      if (error) erroresDeValidacion[campo] = error;
    }

    if (Object.keys(erroresDeValidacion).length > 0) {
      setErroresCampo(erroresDeValidacion);
      setEstado("error");
      setMensajeError("Revisa los campos marcados en rojo.");
      return;
    }

    setErroresCampo({});
    setEstado("enviando");
    setMensajeError(null);

    try {
      const response = await fetch("/api/cotizaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setEstado("error");
        setMensajeError(data?.error ?? "No pudimos enviar tu solicitud.");
        const fieldErrors = data?.detalles?.fieldErrors as Record<string, string[]> | undefined;
        if (fieldErrors) {
          const mapeo: Record<string, string> = {};
          for (const [campo, mensajes] of Object.entries(fieldErrors)) {
            if (mensajes?.[0]) mapeo[campo] = mensajes[0];
          }
          setErroresCampo(mapeo);
        }
        return;
      }

      setNumeroConfirmacion(data.numero);
      setEstado("exito");
    } catch {
      setEstado("error");
      setMensajeError("No pudimos conectar con el servidor. Intenta de nuevo.");
    }
  }

  if (estado === "exito") {
    return (
      <div className="rounded-3xl bg-salvia-soft p-6">
        <p className="text-lg font-semibold text-foreground">Gracias. Recibimos tu solicitud.</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Tu número de solicitud es <span className="text-accent">{numeroConfirmacion}</span>.
          Normalmente te contactamos dentro de 1 a 2 días hábiles por el medio que prefieras.
        </p>
        {numeroConfirmacion && (
          <button
            type="button"
            onClick={async () => {
              try {
                if (!navigator.clipboard) throw new Error("Clipboard no disponible");
                await navigator.clipboard.writeText(numeroConfirmacion);
                setCopiado(true);
                setTimeout(() => setCopiado(false), 2000);
              } catch {
                // El número ya es visible en pantalla para copiar a mano.
              }
            }}
            className="mt-5 rounded-xl border border-border bg-background/70 px-4 py-2 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-foreground/30 active:translate-y-0"
          >
            {copiado ? "¡Copiado!" : "Copiar número"}
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
        onLoad={renderTurnstileWidget}
      />

      {/* Honeypot anti-spam: oculto para personas, visible para bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="sitioWeb">No completar este campo</label>
        <input id="sitioWeb" name="sitioWeb" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className={LABEL_CLASS}>
            Nombre *
          </label>
          <input
            id="nombre"
            name="nombre"
            required
            autoComplete="name"
            onBlur={handleBlur}
            aria-invalid={Boolean(erroresCampo.nombre)}
            aria-describedby={erroresCampo.nombre ? "nombre-error" : undefined}
            className={claseInput("nombre")}
          />
          {erroresCampo.nombre && (
            <p id="nombre-error" className="mt-1 text-xs text-rosa-texto">
              {erroresCampo.nombre}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="empresa" className={LABEL_CLASS}>
            Empresa o negocio
          </label>
          <input
            id="empresa"
            name="empresa"
            autoComplete="organization"
            placeholder="Ej.: Panadería Doña Rosa"
            className={claseInput("empresa")}
          />
        </div>
        <div>
          <label htmlFor="telefono" className={LABEL_CLASS}>
            Teléfono *
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Ej.: 999 888 777"
            required
            onBlur={handleBlur}
            aria-invalid={Boolean(erroresCampo.telefono)}
            aria-describedby={erroresCampo.telefono ? "telefono-error" : undefined}
            className={claseInput("telefono")}
          />
          {erroresCampo.telefono && (
            <p id="telefono-error" className="mt-1 text-xs text-rosa-texto">
              {erroresCampo.telefono}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="correo" className={LABEL_CLASS}>
            Correo *
          </label>
          <input
            id="correo"
            name="correo"
            type="email"
            placeholder="tucorreo@ejemplo.com"
            required
            onBlur={handleBlur}
            aria-invalid={Boolean(erroresCampo.correo)}
            aria-describedby={erroresCampo.correo ? "correo-error" : undefined}
            className={claseInput("correo")}
          />
          {erroresCampo.correo && (
            <p id="correo-error" className="mt-1 text-xs text-rosa-texto">
              {erroresCampo.correo}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="tipoServicio" className={LABEL_CLASS}>
            Tipo de servicio *
          </label>
          <select
            id="tipoServicio"
            name="tipoServicio"
            required
            defaultValue=""
            onBlur={handleBlur}
            aria-invalid={Boolean(erroresCampo.tipoServicio)}
            aria-describedby={erroresCampo.tipoServicio ? "tipoServicio-error" : undefined}
            className={claseInput("tipoServicio")}
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            {tiposServicio.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
            <option value="No estoy seguro / necesito orientación">
              No estoy seguro / necesito orientación
            </option>
          </select>
          {erroresCampo.tipoServicio && (
            <p id="tipoServicio-error" className="mt-1 text-xs text-rosa-texto">
              {erroresCampo.tipoServicio}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="medioContactoPreferido" className={LABEL_CLASS}>
            Medio de contacto preferido
          </label>
          <select
            id="medioContactoPreferido"
            name="medioContactoPreferido"
            defaultValue=""
            className={claseInput("medioContactoPreferido")}
          >
            <option value="">Selecciona una opción</option>
            {MEDIO_CONTACTO_OPCIONES.map((medio) => (
              <option key={medio} value={medio}>
                {medio}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="presupuestoAprox" className={LABEL_CLASS}>
            Presupuesto aproximado
          </label>
          <select
            id="presupuestoAprox"
            name="presupuestoAprox"
            defaultValue=""
            className={claseInput("presupuestoAprox")}
          >
            <option value="">Selecciona una opción</option>
            {PRESUPUESTO_OPCIONES.map((opcion) => (
              <option key={opcion} value={opcion}>
                {opcion}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fechaEstimadaInicio" className={LABEL_CLASS}>
            Fecha estimada para iniciar
          </label>
          <select
            id="fechaEstimadaInicio"
            name="fechaEstimadaInicio"
            defaultValue=""
            className={claseInput("fechaEstimadaInicio")}
          >
            <option value="">Selecciona una opción</option>
            {FECHA_INICIO_OPCIONES.map((opcion) => (
              <option key={opcion} value={opcion}>
                {opcion}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="descripcionNecesidad" className={LABEL_CLASS}>
          Cuéntanos qué necesitas *
        </label>
        <textarea
          id="descripcionNecesidad"
          name="descripcionNecesidad"
          required
          rows={4}
          placeholder="Ej.: Tengo una cafetería y quiero mostrar mi carta y recibir pedidos por WhatsApp"
          onBlur={handleBlur}
          aria-invalid={Boolean(erroresCampo.descripcionNecesidad)}
          aria-describedby={erroresCampo.descripcionNecesidad ? "descripcionNecesidad-error" : undefined}
          className={claseInput("descripcionNecesidad")}
        />
        {erroresCampo.descripcionNecesidad && (
          <p id="descripcionNecesidad-error" className="mt-1 text-xs text-rosa-texto">
            {erroresCampo.descripcionNecesidad}
          </p>
        )}
      </div>

      <div ref={turnstileContainerRef} />

      {mensajeError && (
        <p role="alert" className="rounded-2xl bg-rosa-soft px-4 py-3 text-sm text-rosa-texto">
          {mensajeError}
        </p>
      )}

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="w-full rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0 disabled:translate-y-0 disabled:opacity-50 sm:w-auto"
      >
        {estado === "enviando" ? "Enviando..." : "Enviar solicitud"}
      </button>
    </form>
  );
}
