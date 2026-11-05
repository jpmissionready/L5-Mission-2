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
    return {discount_rate: discount};
}

// Timestamp: npm test failing