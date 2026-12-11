import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    PUBLIC_PAST_SONGS_AMOUNT: {
        public: true,
        static: false,
        description: 'Number of past songs to show (positive integer, default 3)',
        schema: (value) => {
            if (value === undefined) {
                return 3;
            }

            const amount = Number(value);
            if (!Number.isInteger(amount) || amount <= 0) {
                throw new Error(`PUBLIC_PAST_SONGS_AMOUNT must be a positive integer, got "${value}"`);
            }
            
            return amount;
        }
    }
});
