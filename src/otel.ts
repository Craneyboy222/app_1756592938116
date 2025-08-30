export function initOTel(){ try{ const url = process.env.OTEL_EXPORTER_OTLP_ENDPOINT; if(!url) return; /* configure SDK here */ } catch{} }
