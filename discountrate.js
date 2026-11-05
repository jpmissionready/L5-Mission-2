export function calculateDiscountRate(input) 
{
    let age = input.age;
    let exp = input.experience;
    let discount = 0;

    // Age-related buffs. All stacking
    // >= is or greater than
    if (age >= 40) 
    {   
        discount = discount + 5;
    }
    if (age >= 25) 
    {
        discount = discount + 5;
    }
    // Experience related buffs
    if (exp >= 10) 
    {
        discount = discount + 5;
    }  
    if (exp >= 5) 
    {
        discount = discount + 5;
    }
    // Negative Numbers
    if (age < 0)
    {
        throw new Error("ERROR: Negative value in age")
    }
    if (exp < 0)
    {
        throw new Error("ERROR: Negative value in years of experience")
    }
    // Non Numbers
    if (typeof age !== "number")
    {
        throw new Error("ERROR: Input is not a number")
    }
    if (typeof exp !== "number")
    {
        throw new Error("ERROR: Input is not a number")
    }
    return {discount_rate: discount};
}

