
export default function useFetchAPI() {
    const fetchData = async (url, method = "GET", body = null, isFormData = false) => {
        try {
            const token = localStorage.getItem('token');

            const headers = {
                ...(token && { Authorization: `Bearer ${token}` }),
                ...(body && !isFormData && { "Content-Type": "application/json" })
            };

            const res = await fetch(url, {
                method,
                headers,
                body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
            });

            const data = await res.json();

            if (!res.ok) throw data;

            return data;
        } catch (err) {
            throw err;
        }
    };

    return { fetchData };
}
