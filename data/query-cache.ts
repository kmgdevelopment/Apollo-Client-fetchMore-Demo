import { InMemoryCache } from "@apollo/client";
import { offsetLimitPagination } from "@apollo/client/utilities";

const keyArgs = ["section", "search", "relatedTo"];

const queryCache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        entries: offsetLimitPagination(keyArgs),
        entryCount: {
          keyArgs: keyArgs,
        },
      },
    },
  },
});

export default queryCache;
