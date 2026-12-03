// Recorded by running code/main.py on the bundled MovieLens 100K split (random_state=42).
export const filmRecommendationRun = {
  ratings: 100000, users: 943, movies: 1682, sparsity: 0.9369533063577546, train: 80000, test: 20000, neighbors: 30, factors: 50, weights: [0.33, 0.34, 0.33], exampleUser: 42,
  models: [
    { id: "collaborative", rmse: 0.979758774334105, mae: 0.7631205547956506, mape: 30.552175013314383 },
    { id: "svd", rmse: 0.9475112497801575, mae: 0.742023357679293, mape: 29.35586770558696 },
    { id: "content", rmse: 1.081621603640464, mae: 0.866540532688479, mape: 34.47412258272957 },
    { id: "hybrid", rmse: 0.9429260123908249, mae: 0.7461964331479177, mape: 30.11001633574335 },
  ],
  examples: [
    { movieId: 174, title: "Raiders of the Lost Ark (1981)", prediction: 4.4731428760993, actual: 5 },
    { movieId: 606, title: "All About Eve (1950)", prediction: 4.408139403360589, actual: 3 },
    { movieId: 136, title: "Mr. Smith Goes to Washington (1939)", prediction: 4.348716672264586, actual: 4 },
  ],
} as const
