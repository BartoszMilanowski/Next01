"use client"
import React, { useActionState, useCallback, useState } from "react"
import { savePost } from "../actions"
import { useFormStatus } from "react-dom"
import { ErrorForm } from "@/common/components/Form/ErrorForm"

export const PostForm = ({ post }) => {
  const [state, formAction] = useActionState(savePost, {
    errors: {}
  })

  return (
    <form action={formAction}>
      <FormContent post={post} state={state} />
    </form>
  )
}

const FormContent = ({ post, state }) => {
  const { pending } = useFormStatus()

  const [values, setValues] = useState({
    title: post?.title || "",
    body: post?.body || "",
    tags: post?.tags.join(",") || ""
  })

  const setValue = useCallback(
    e => {
      setValues(prev => {
        return { ...prev, ...{ [e.target.name]: e.target.value } }
      })
    },
    [setValues]
  )

  return (
    <>
      <div className="form-line">
        <label>Tytuł:</label>
        <input
          onChange={setValue}
          value={values.title}
          name="title"
          type="text"
        />
        <ErrorForm errors={state.errors.title} />
      </div>
      <div className="form-line">
        <label>Treść:</label>
        <textarea
          onChange={setValue}
          value={values.body}
          name="body"
        ></textarea>
        <ErrorForm errors={state.errors.body} />
      </div>
      <div className="form-line">
        <label>Tagi:</label>
        <small>Tagi dodawaj po przecinku</small>
        <input onChange={setValue} value={values.tags} name="tags" />
        <ErrorForm errors={state.errors.tags} />
      </div>
      <input type="hidden" name="id" value={post?.id} />
      <button disabled={pending} className="btn">
        {pending ? "Wysyłanie..." : "Zapisz"}
      </button>
    </>
  )
}
