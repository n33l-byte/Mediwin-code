import { useEffect } from "react";

export const useSEO = ({ title, description, schema }) => {
    useEffect(() => {
        document.title = title;
        const meta = document.querySelector('meta[name="description"]');
        const prev = meta?.getAttribute("content");
        if (meta) meta.setAttribute("content", description);
        let script;
        if (schema) {
            script = document.createElement("script");
            script.type = "application/ld+json";
            script.id = "page-schema";
            script.text = JSON.stringify(schema);
            document.head.appendChild(script);
        }
        return () => {
            if (meta && prev) meta.setAttribute("content", prev);
            if (script) script.remove();
        };
    }, [title, description, schema]);
};
