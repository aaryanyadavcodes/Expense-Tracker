// isme ham queries likhenge like search user by email , id and all;

export const CREATE_USER = `
    INSERT INTO users (name, email, password)
    VALUES ($1, $2, $3)
    RETURNING *;
`

export const SEARCH_EMAIL = `
    SELECT * FROM users
    WHERE email = $1;
`;

export const UPDATE_TOKEN = `
    UPDATE users
    SET refresh_token_hash = $1
    WHERE id = $2
    RETURNING refresh_token_hash;
`;

export const SEARCH_ID = `
    select * from users 
    where id = $1
`

// return total income
export const TOTAL_INCOME = `
    SELECT COALESCE(SUM(amount), 0) AS total_income
    FROM transactions
    WHERE type = 'income'
    AND USER_ID = $1;
`;

// return total expense
export const TOTAL_EXPENSE = `
    SELECT COALESCE(SUM(amount), 0) AS total_income
    FROM transactions
    WHERE type = 'expense'
    AND USER_ID = $1;
`;

// return maximum income 
export const MAXI_INCOME = `
    SELECT MAX(amount)
    FROM transactions
    WHERE type = 'income'
    AND USER_ID = $1;
`;

// return maximum expense
export const MAXI_EXPENSE = `
    SELECT MAX(amount)
    FROM transactions
    WHERE type = 'expense'
    AND USER_ID = $1;
`;

// create transactions
export const CREATE_TRANSACTION_EXPENSE_INCOME = `
    INSERT INTO transactions(title,description,amount,type,category,user_id)
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *;
`

// edit transactions
export const UPDATE_TRANSACTIONS_DATA = `
    UPDATE transactions
    SET title = $1,
    DESCRIPTION = $2,
    AMOUNT = $3,
    CATEGORY = $4,
    TYPE = $5
    WHERE ID = $6
    AND 
    USER_ID = $7
    RETURNING *;
`

// read/get transactions
export const GET_TRANSACTIONS_DATA = `
    SELECT * FROM transactions
    WHERE user_id = $1
`

// delete transactions
export const DELETE_TRANSACTION = `
    DELETE FROM transactions
    WHERE ID = $1
    AND
    USER_ID = $2
    RETURNING *;
`

// Each category income like salary = 120000,business = 32100 and all;
export const TOTAL_CATEGORY_INCOME = `
    SELECT
    CATEGORY,
    SUM(AMOUNT) AS TOTAL_INCOME
    FROM transactions
    WHERE TYPE = 'income'
    AND USER_ID = $1
    GROUP BY CATEGORY;
`

// Each category expense like food = 12000,movie = 3210 and all;
export const TOTAL_CATEGORY_EXPENSE = `
   SELECT
    CATEGORY,
    SUM(AMOUNT) AS TOTAL_INCOME
    FROM transactions
    WHERE TYPE = 'expense'
    AND USER_ID = $1
    GROUP BY CATEGORY;
`