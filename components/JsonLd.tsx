interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured JSON-LD metadata safely for Google Rich Results.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
