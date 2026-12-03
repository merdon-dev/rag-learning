
import { ragEvaluationDataset, type EvaluationQuery } from "../data/rag-evaluation-dataset.js";
import type { DocumentWithSimilarity, RetrievalResult } from "../types/embeddingType.js";
import { queryDocuments } from "./query.service.js";

export async function runEvaluation(
    evaluationQueries: EvaluationQuery[],
): Promise<RetrievalResult[]> {

    const results: RetrievalResult[] = [];

    for (const query of evaluationQueries) {
        // 1. Run traditional search

        const traditionalTopKqueryDocuments = await queryDocuments(query.query, 5, 0)
        console.log({ traditionalTopKqueryDocuments });


        const returnTypeRetrived: RetrievalResult = {
            queryId: query.id, retrievedDocumentIds: traditionalTopKqueryDocuments?.map((doc: DocumentWithSimilarity) => doc.id.toString())
        }

        results.push(returnTypeRetrived)

        // 2. Store retrieved document IDs

    }

    return results;
}


const traditionalResults = await runEvaluation(
    ragEvaluationDataset
);

console.log(traditionalResults);

console.log(
    JSON.stringify(traditionalResults, null, 2)
);

export async function runMMREvaluation(
    evaluationQueries: EvaluationQuery[], k: number,
    lambda: number,

): Promise<RetrievalResult[]> { }

const mmrResults = await runMMREvaluation(
    ragEvaluationDataset,
    5,
    0.9,
);

console.log("MMR λ = 0.9 Results:", mmrResults);