import { fetchClient } from "@/common/clientAPI/fetchClient";

const InfoPage = async ({ params }) => {
    const content = await fetchClient(`/contents/${encodeURIComponent(
        params.path.join('/')
    )}`
    );

    return (
        <div>
            <h1>{content.title}</h1>
            <p>{content.body}</p>
            params: {params.path.join('/')}
        </div>
    )
};

export default InfoPage;

//${process.env.API_URL}