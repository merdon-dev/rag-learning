export function precisionAtK(
  retrievedIds: string[],
  relevantIds: string[],
  k: number,
): number {
  const topK = retrievedIds.slice(0, k);

  const relevantSet = new Set(relevantIds);

  const relevantCount = topK.filter((id) => relevantSet.has(id)).length;

  return relevantCount / k;
}

const retrieved = ["pg-01", "pg-03", "api-01", "pg-11", "db-01"];

const relevant = ["pg-01", "pg-02", "pg-11", "pg-16"];

export var precisionatK = function (
  retrievedIds: string[],
  relevant: string[],
  k: number,
) {
  const topK = retrievedIds.slice(0, k);

  const releventSet = new Set(relevant);

  const releventCount = topK.filter((id) => releventSet.has(id)).length;

  return releventCount / k;
};

const retrievedIds = ["pg-01", "pg-02", "pg-03"];

const relevant2 = ["pg-01", "pg-02", "pg-04", "pg-05"];

const k = 3;

console.log(precisionAtK(retrievedIds, relevant2, k));

export function recallAtK(
  retrievedIds: string[],
  relevant: string[],
  k: number,
) {
  const topK = retrievedIds.slice(0, k);

  const releventSet = new Set(relevant);

  const releventCount = topK.filter((id) => releventSet.has(id)).length;

  return releventCount / relevant.length;
}

console.log(recallAtK(retrievedIds, relevant2, k));
