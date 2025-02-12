import { z } from "zod";
import { CommonUser } from "@/types/next-auth-extension";
import Apartment from "@/app/apartment/[id]/page";

export const existingUserSchema = z.object({
  username: z
    .string()
    .min(3, {
      message: "Username is too short",
    })
    .max(255, {
      message: "Username should be at most 255 characters",
    }),
  password: z
    .string()
    .min(3, {
      message: "Password is too short",
    })
    .max(255, {
      message: "Password should be at most 255 characters",
    }),
});
export type existingUser = z.infer<typeof existingUserSchema>;

export const newUserSchema = z
  .object({
    username: z
      .string()
      .min(3, {
        message: "Username is too short",
      })
      .max(255, {
        message: "Username should be at most 255 characters",
      }),
    email: z
      .string()
      .min(10, {
        message: "Email is too short",
      })
      .max(100, {
        message: "Email should be at most 255 characters",
      })
      .email("Invalid email address"),
    password: z
      .string()
      .min(3, {
        message: "Password is too short",
      })
      .max(255, {
        message: "Password should be at most 255 characters",
      })
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^a-zA-Z0-9]/,
        "Password must contain at least one special character",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password == data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });
export type newUser = z.infer<typeof newUserSchema>;

export type apartment = {
  id: number;
  name: string;
  cost: string;
  cityObject: string | null;
  images: {
    id: number;
    image: string;
  }[];
  owner: CommonUser | null;
  location: string;
  no_of_bedrooms: number;
  city: string;
  description: string;
  no_of_toilets: number;
  inside: string | null;
  posted_on?: Date | null;

  deposit: number | null;
  per_month: number | null;
  property_type: string;
  negotiable: boolean;
  square_feet: number;
  sold_to: CommonUser | null;
  contact_no: string | null;
  email: string | null;
  amneties: string[] | null;
  nearby: string[] | null;
};

export type apartmentFeaturesType = {
  id: number;
  no_of_bedrooms: number;
  property_type: string;
  preferred_tenant: string;
  possession: string;
  parking: string;
  age_of_building: string;
  balcony: number;
  posted_on: Date | null;
};

export type ApartmentOverviewType = {
  id: number;
  furnishing_status: string;
  water_supply: string;
  facing: string;
  floor: string;
  non_veg_allowed: string;
  gated_security: string;
};

export interface ApartmentDataFetchType extends apartment {
  id: number;
  apartmentfeatures: apartmentFeaturesType;
  apartmentoverview: ApartmentOverviewType;
  amenities: string[];
}
export interface PaymentType {
  id: number;
  amount: number;
  user: CommonUser;
  payment_status: string;
  payment_date: string;
}
