"use client"
import { useCallback } from "react"
import { likePost } from "./actions"

export const LikePost = ({ postId }) => {
    const onLike = useCallback(async () => {
        await likePost(postId)
    }, [postId])
    return (
        <div>
            <button onClick={onLike} className="btn">
                Lubię to!
            </button>
        </div>
    )
}

