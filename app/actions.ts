'use server'
import { supabase } from "@/lib/supabase"
import { validateEmail, validatePhone } from "./validation"

export async function joinWaitlist(email: string, phone?: string) {

    if (!email) return { error: 'Email is required' }
    if (!validateEmail(email)) return { error: 'Invalid email' }

    if (phone && !validatePhone(phone)) return { error: 'Invalid phone number' }

    const { error } = await supabase.from('waitlist').insert({
        email,
        phone
    });

    if (error) {
        if (error.code === '23505') {
            if (error.message.includes('phone')) {
                return { error: 'This phone number is already on the waitlist!' };
            }
            return { error: "Looks like you're already on the waitlist!" };
        }

        return { error: 'Something went wrong. Please try again later.' };
    }

    return { success: true };
}