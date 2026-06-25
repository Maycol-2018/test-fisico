import { UserFact } from "@/app/hooks/useIndexedMemory";
import { Category } from "@/domain/context-category/category";

export const getValidCategory = (category: string) => {
    return Object.values(Category).includes(category as Category)
            ? (category as Category)
            : Category["Hábitos de salud física y mental"];
}

export const userFactToStringArray = (facts: UserFact[]) => {
    return facts.map((userFact) => userFact.fact);
}

