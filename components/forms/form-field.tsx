"use client";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormFieldProps {
	label: string;
	id: string;
	name: string;
	placeholder?: string;
	required?: boolean;
	textarea?: boolean;
	onChange?: (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => void;
	error?: string | string[] | undefined;
	helperText?: string;
}

export const FormField = ({
	label,
	id,
	name,
	placeholder,
	required,
	onChange,
	error,
	helperText,
	textarea,
}: FormFieldProps) => {
	return (
		<div className="space-y-2">
			<Label htmlFor={id}>{label}</Label>
			{textarea ? (
				<Textarea
					id={id}
					name={name}
					placeholder={placeholder}
					required={required}
					className="border w-full px-0.5 text-xs font-light "
					onChange={
						onChange as (event: React.ChangeEvent<HTMLTextAreaElement>) => void
					}
				/>
			) : (
				<input
					type="text"
					id={id}
					name={name}
					placeholder={placeholder}
					required={required}
					onChange={
						onChange as (event: React.ChangeEvent<HTMLInputElement>) => void
					}
					className="border w-full px-0.5 h-6 text-xs"
				/>
			)}
			{helperText && (
				<p className="text-muted-foreground font-normal text-xs">
					{helperText}
				</p>
			)}
			{error && <p className="text-destructive text-sm"> {Array.isArray(error) ? error.join(", ") : error}</p>}
		</div>
	);
};
