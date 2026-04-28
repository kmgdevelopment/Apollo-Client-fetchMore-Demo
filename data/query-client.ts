import { ApolloClient, HttpLink } from '@apollo/client';
import queryCache from './query-cache';

const queryClient = new ApolloClient({
    link: new HttpLink({
        uri: 'https://dinnerat8-cms.kristengrote.com/index.php?action=graphql/api', 
        headers: {
            Authorization: 'Bearer r77TR9BLo35sggak4jMW3iaKxYTpZDjs' 
        },
    }),
    cache: queryCache
});

export default queryClient;