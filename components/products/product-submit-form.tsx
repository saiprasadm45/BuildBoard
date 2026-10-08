"use client";
import { Button } from "../ui/button";
import { FormField } from "../forms/form-field";
import { Label } from "../ui/label";
import { Loader2Icon, SparkleIcon } from "lucide-react";
import {SubmitProduct} from "@/lib/products/server-actions"
import { useActionState} from 'react'


	const initialState = {
		message: "",
		error: undefined,
		success: false,
	};

export default function ProductSubmitForm() {
	const [state, formAction, ispending] = useActionState(SubmitProduct, initialState);

	const {error, message, success} = state;

	return (
		<form className="space-y-4" action={formAction}>
			<FormField
				label="Product Name"
				id="name"
				name="name"
				placeholder="My Awesome Project"
				required
				onChange={() => {}}
				error={error?.name}
			/>
            <FormField
                label="Slug"
                id="slug"
                name="slug"
                placeholder="my-awesome-project"
                required
                onChange={() => {}}
                helperText="URL-friendly version of your product name."
                error={error?.slug}
            />

            <FormField
                label="Description"
                id="description"
                name="description"
                placeholder="Tell us about your product"
                textarea
                onChange={() => {}}
                error={error?.description}
            />

            <FormField
                label="Tagline"
                id="tagline"
                name="tagline"
                placeholder="A brief description of your product"
                onChange={() => {}}
                error={error?.tagline}
            />

            <FormField
                label="Website Url"
                id="url"
                name="url"
                placeholder="https://yourwebsite.com"
                required
                onChange={() => {}}
                helperText="Enter your product's website URL. Make sure to include the full URL, including 'https://'."
                error={error?.url}
            />
            <FormField
                label="Tags"
                id="tags"
                name="tags"
                placeholder="AI, Productivity, SaaS"
                onChange={() => {}}
                   helperText="Comma-separated tags(e.g. Ai, SaaS, Productivity)"
                error={error?.tags}
            />
            <Button type="submit" size="lg" className="w-full cursor-pointer mt-2.5">
			   {ispending ? <Loader2Icon className="mr-2 h-4 w-4 animate-spin" /> : (<><SparkleIcon className="mr-2 h-4 w-4" /> Submit Product</>)}
			</Button>
			{/* <div className="space-y-2">
				<Label htmlFor="name">Product Name</Label>
				<input
					type="text"
					id="name"
					name="name"
					placeholder="My Awesome Project"
					required
					onChange={() => {}}
				/>
			</div>
			<div className="space-y-2">
				<Label htmlFor="slug">Slug</Label>
				<input
					type="text"
					id="slug"
					name="slug"
					placeholder="My Awesome Project"
					required
					onChange={() => {}}
				/>
			</div>
			<div className="space-y-2">
				<Label htmlFor="tagline">Tagline</Label>
				<input
					type="text"
					id="tagline"
					name="tagline"
					placeholder="-"
					onChange={() => {}}
				/>
			</div>
			<div className="space-y-2">
				<Label htmlFor="url">Website Url</Label>
				<input
					type="text"
					id="url"
					name="url"
					placeholder="https://yourwebsite.com"
					required
					onChange={() => {}}
				/>
			</div>
			<div className="space-y-2">
				<Label htmlFor="tags">Tags</Label>
				<input
					type="text"
					id="tags"
					name="tags"
					placeholder="AI, Productivity, SaaS"
					onChange={() => {}}
				/>
			</div> */}
		</form>
	);
}
