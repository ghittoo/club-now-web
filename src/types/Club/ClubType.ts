import ClubData from "./ClubData";
import GhostClubData from "./GhostClubData";

/**
 * type
 * - 0: regular club
 * - 1: ghost club
 */
export type ClubType = {
    type: 0
    club: ClubData
} | {
    type: 1
    club: GhostClubData
}