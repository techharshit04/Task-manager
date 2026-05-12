import React, { useEffect, useState } from "react";

export default function useLoader() {
    let [loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 3000);
    }, [])
    return { loading, setLoading }
}