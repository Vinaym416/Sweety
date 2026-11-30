import { createFileRoute, redirect } from "@tanstack/react-router";
// / sends visitors to the dashboard; the dashboard sends signed-out visitors to /login.
export const Route = createFileRoute("/")({
    head: () => ({
        meta: [
            { title: "Sweety – Blood Glucose Tracker" },
            { name: "description", content: "Track daily blood glucose readings and see clear reports." },
            { property: "og:title", content: "Sweety – Blood Glucose Tracker" },
            { property: "og:description", content: "Track daily blood glucose readings and see clear reports." },
            { property: "og:type", content: "website" },
            { name: "twitter:card", content: "summary" },
        ],
    }),
    beforeLoad: () => {
        throw redirect({ to: "/dashboard" });
    },
});
