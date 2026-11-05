export function calculateDiscountRate(input) 
{
    let age = input.age;
    let exp = input.experience;
    let discount = 0;

    // CHECK for Negative Numbers
    if (age < 0)
    {
        throw new Error("ERROR: Negative value in age")
    }
    if (exp < 0)
    {
        throw new Error("ERROR: Negative value in years of experience")
    }
    // CHECK for Non Numbers
     if (!Number.isFinite(age))
    {
        throw new Error("ERROR: Input is not a number")
    }
    if (!Number.isFinite(exp))
    {
        throw new Error("ERROR: Input is not a number")
    }
    // Add to rate based on rules
    // >= is or greater than
    if (age >= 40) 
    {   
        discount = discount + 5;
    }
    if (age >= 25) 
    {
        discount = discount + 5;
    }
    if (exp >= 10) 
    {
        discount = discount + 5;
    }  
    if (exp >= 5) 
    {
        discount = discount + 5;
    }
    return {discount_rate: discount};
}

