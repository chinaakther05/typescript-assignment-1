## Pick and Omit: Smart Ways to Reuse Interfaces
In large projects, we often need only small parts of a large interface. Instead of rewriting code, TypeScript provides Pick and Omit to create specialized "slices" of a master interface.

What are Pick and Omit?
Pick: Selects specific properties from an existing interface.

Omit: Removes specific properties and keeps everything else.

Why use them? (The DRY Principle)
To keep code DRY (Don't Repeat Yourself), we should avoid creating multiple similar interfaces. Pick and Omit allow us to reuse a single source of truth.

Example:
TypeScript

interface User {
    id: number;
    name: string;
    email: string;
    address: string;
}

// Use Pick to get only name and email
type ContactInfo = Pick<User, "name" | "email">;

// Use Omit to remove address
type UserBasic = Omit<User, "address">;

Main Benefits:
No Duplication: You don't have to rewrite properties manually.

Easy Maintenance: Changes in the Master Interface automatically update all "slices."

Cleaner Code: Reduces clutter and makes specialized types easy to read.