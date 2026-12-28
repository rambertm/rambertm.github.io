import { Firebase } from "./Firebase.js";

const COLLECTION_NAME = "quizgame_nrdrm";
const DEFAULT_RANKING_COUNT = 10;

const quizGameRef = Firebase.collection(
    Firebase.db,
    COLLECTION_NAME
);

async function SubmitScore(player, score) {
    const playerName = player.trim();

    if (!playerName) {
        throw new Error("ScoreBoard: Player name is required.");
    }

    if (!Number.isInteger(score) || score < 0) {
        throw new Error("ScoreBoard: Invalid score.");
    }

    const docRef = await Firebase.addDoc(quizGameRef, {
        player: playerName,
        score,
        date: Firebase.serverTimestamp()
    });

    return docRef.id;
}

async function GetTopScores(count = DEFAULT_RANKING_COUNT) {
    if (!Number.isInteger(count) || count <= 0) {
        throw new Error("ScoreBoard: Invalid ranking count.");
    }

    const q = Firebase.query(
        quizGameRef,
        Firebase.orderBy("score", "desc"),
        Firebase.limit(count)
    );

    const snapshot = await Firebase.getDocs(q);

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
}

const ScoreBoard = {
    SubmitScore,
    GetTopScores
};

export default ScoreBoard;