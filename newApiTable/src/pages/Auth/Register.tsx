"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRegister } from "@/hooks/useAuth"
import { toast } from "sonner"
import { registerSchema, type RegisterFormData } from "@/lib/authValidation"

// Reusable Form Input Component
interface FormInputProps {
  id: string
  label: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
}

function FormInput({ id, label, type = "text", value, onChange, required = false }: FormInputProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  )
}

// Reusable Form Select Component
interface FormSelectProps {
  label: string
  value: string
  onValueChange: (value: string) => void
  placeholder: string
  options: { value: string; label: string }[]
}

function FormSelect({ label, value, onValueChange, placeholder, options }: FormSelectProps) {
  return (
    <div>
      <Label>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

// Form Structure Component
interface FormStructureProps {
  title: string
  onSubmit: (e: React.FormEvent) => void
  children: React.ReactNode
  submitText: string
  isLoading: boolean
  footerText: string
  footerLinkText: string
  footerLinkTo: string
}

function FormStructure({ 
  title, 
  onSubmit, 
  children, 
  submitText, 
  isLoading, 
  footerText, 
  footerLinkText, 
  footerLinkTo 
}: FormStructureProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            {children}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? `${submitText}...` : submitText}
            </Button>
          </form>
          <p className="text-center mt-4 text-sm">
            {footerText}{" "}
            <Link to={footerLinkTo} className="text-blue-600 hover:underline">
              {footerLinkText}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export function Register() {
  const navigate = useNavigate()
  const registerMutation = useRegister()
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    birthDate: "",
    gender: "male",
    userType: "customer"
  })
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const validatedData = registerSchema.parse(formData)
      setErrors({})
      
      registerMutation.mutate(validatedData, {
        onSuccess: () => {
          toast.success('Registration successful! Check your email for login credentials.')
          navigate('/login')
        },
        onError: (error: any) => {
          toast.error(error.message || 'Registration failed')
        }
      })
    } catch (error: any) {
      if (error.errors) {
        const fieldErrors: Partial<RegisterFormData> = {}
        error.errors.forEach((err: any) => {
          fieldErrors[err.path[0] as keyof RegisterFormData] = err.message
        })
        setErrors(fieldErrors)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleGenderChange = (value: string) => {
    setFormData({ ...formData, gender: value as "male" | "female" | "other" })
  }

  const handleUserTypeChange = (value: string) => {
    setFormData({ ...formData, userType: value as "customer" | "worker"  })
  }

  const formFields = [
    {
      id: "firstName",
      label: "First Name",
      type: "text",
      required: true,
      gridCol: "md:col-span-1"
    },
    {
      id: "lastName",
      label: "Last Name",
      type: "text",
      required: true,
      gridCol: "md:col-span-1"
    },
    {
      id: "email",
      label: "Email",
      type: "email",
      required: true,
      gridCol: "md:col-span-2"
    },
    {
      id: "mobile",
      label: "Mobile Number",
      type: "tel",
      required: true,
      gridCol: "md:col-span-2"
    },
    {
      id: "birthDate",
      label: "Birth Date",
      type: "date",
      required: true,
      gridCol: "md:col-span-1"
    }
  ]

  const selectFields = [
    {
      id: "gender",
      label: "Gender",
      placeholder: "Select gender",
      options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "other", label: "Other" }
      ],
      gridCol: "md:col-span-1"
    },
    {
      id: "userType",
      label: "User Type",
      placeholder: "Select user type",
      options: [
        { value: "customer", label: "Customer" },
        { value: "worker", label: "Worker" },
        
      ],
      gridCol: "md:col-span-2"
    }
  ]

  return (
    <FormStructure
      title="Register"
      onSubmit={handleSubmit}
      submitText="Register"
      isLoading={registerMutation.isPending}
      footerText="Already have an account?"
      footerLinkText="Login"
      footerLinkTo="/login"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formFields.map((field) => (
          <div key={field.id} className={field.gridCol}>
            <FormInput
              id={field.id}
              label={field.label}
              type={field.type}
              value={formData[field.id as keyof typeof formData]}
              onChange={handleChange}
              required={field.required}
            />
          </div>
        ))}
        
        {selectFields.map((field) => (
          <div key={field.id} className={field.gridCol}>
            <FormSelect
              label={field.label}
              value={formData[field.id as keyof typeof formData]}
              onValueChange={field.id === "gender" ? handleGenderChange : handleUserTypeChange}
              placeholder={field.placeholder}
              options={field.options}
            />
          </div>
        ))}
      </div>
    </FormStructure>
  )
}