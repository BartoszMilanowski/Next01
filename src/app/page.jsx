import { commonMetadata } from "@/common/shared-metadata";

export const metadata ={
    title: `Strona główna | ${commonMetadata.title}`,
    description: "This is main page"
}

export default function MainPage() {
    return (
        <div>
            <h1>Strona główna</h1>
        </div>
    );
}