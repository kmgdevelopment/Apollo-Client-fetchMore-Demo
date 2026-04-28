import styles from "./recipe-entries-list.module.scss";
import { useQuery } from "@apollo/client/react";
import GET_RECIPE_ENTRIES from "../../data/recipe-listing-query";
import { useOnInView } from "react-intersection-observer";
import { useRef } from "react";

import type RecipeListingQuery from "../../types/recipe-listing-query";

export default function RecipeEntriesList({
  pageNum,
}: {
  pageNum: number
}) {

  const queryEntryLimit = 10;
  const queryOffset = useRef((pageNum - 1) * queryEntryLimit); // 0 if page number is 1 or not defined

  const queryVariables = {
    section: ["recipes"],
    limit: queryEntryLimit,
    offset: queryOffset.current,
  };

  const { data, error, networkStatus, fetchMore } =
    useQuery<RecipeListingQuery>(GET_RECIPE_ENTRIES, {
      variables: queryVariables,
      notifyOnNetworkStatusChange: true,
    });

  const inViewRef = useOnInView((inView) => {
    if (inView && data && data.recipeList.length < data.entryCount) {
      fetchMore({
        variables: {
          offset: (queryOffset.current = data.recipeList.length),
        },
      });
    }
  });

  if (error) {
    console.error(`Apollo Fetch Error: ${error}`);
    return <p>There was an error fetching the recipes.</p>;
  }

  if (!data) return <p>There are no recipes that match your filters.</p>;

  return (
    <>
      <ul className={styles["recipe-entries-list"]}>
        {data.recipeList.map((entry) => {
          return (
            <li className="item" key={entry.id}>
              {entry.title}
            </li>
          );
        })}
      </ul>

      {networkStatus !== 3 && (
        <div className="pager" ref={inViewRef}>
          Load More
        </div>
      )}
    </>
  );
}
