# Zod TypeScript-First Schema Validation with React Hook Form

**Student:** Madani Hamdi  
**UID:** 24BCY0005  
**Experiment:** 8B

---

## 📋 Project Overview

This project demonstrates the integration of **Zod** (TypeScript-first schema validation) with **React Hook Form** to build a robust, type-safe authentication system with Login and Registration forms.

The application showcases:
- ✅ Schema-driven validation using Zod
- ✅ Type-safe form handling with React Hook Form
- ✅ Clean, reusable Zod schemas
- ✅ Professional UI with Tailwind CSS
- ✅ Real-time form validation with error messages

---

## 🛠️ Tech Stack

- **Next.js** - React framework for production
- **React Hook Form** - Performant form state management
- **Zod** - TypeScript-first schema validation
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

---

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- pnpm (Package manager)

### Setup Steps

```bash
# Navigate to project directory
cd 24BCY0005_8B_Madani_Hamdi

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
24BCY0005_8B_Madani_Hamdi/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (Login form)
│   ├── globals.css         # Global styles & background
│   └── register/
│       └── page.tsx        # Registration page
├── components/
│   ├── LoginForm.tsx       # Login form component
│   └── RegisterForm.tsx    # Registration form component
├── lib/
│   └── schemas.ts          # Zod validation schemas
├── public/
│   └── images/
│       └── background.jpg  # Background image
├── package.json            # Dependencies
└── tsconfig.json           # TypeScript configuration
```

---

## 🔐 Schemas

### Login Schema
```typescript
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
```

### Registration Schema
```typescript
const registrationSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  age: z.number().min(18, "Must be at least 18 years old"),
});
```

---

## 📋 Features

### Login Page
- Email validation
- Password validation
- Error message display
- Link to registration page

### Registration Page
- Username validation
- Email validation
- Password validation
- Age validation
- Comprehensive error handling

---

## 🎨 UI/UX

- **Dark themed background** with hacker aesthetic
- **Responsive design** that works on all devices
- **Real-time validation** with instant error feedback
- **Clean, intuitive interface** inspired by modern design patterns

---

## 🚀 Key Concepts

### 1. Zod Schema Definition
Define your data structure once and get automatic TypeScript types:

```typescript
const schema = z.object({
  name: z.string(),
  age: z.number(),
});

type User = z.infer<typeof schema>;
```

### 2. React Hook Form Integration
Connect Zod to React Hook Form using the resolver:

```typescript
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema),
});
```

### 3. Type Safety
All form data is automatically typed based on the schema, providing full IDE autocomplete and type checking.

---

## 📝 Available Scripts

```bash
# Development server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Linting
pnpm lint
```

---

## 🎓 Learning Outcomes

By completing this experiment, you've learned:

✅ How to define and use Zod schemas for validation  
✅ How to integrate React Hook Form with Zod  
✅ Type inference from schemas using `z.infer`  
✅ Building responsive forms with Tailwind CSS  
✅ Error handling and user feedback patterns  
✅ Next.js routing and component structure  

---

## 📚 Resources

- [Zod Documentation](https://zod.dev)
- [React Hook Form Documentation](https://react-hook-form.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## 📧 Contact

**Student:** Madani Hamdi  
**UID:** 24BCY0005  
**Experiment:** 8B
**Mail:** almadany235@gmail.com


---

**Created with ❤️ for Learning Full Stack Development**
