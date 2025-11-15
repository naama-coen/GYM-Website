import { getAllMembershipsM, getMembershipByIDM, createMembershipM, updateMembershipM, deleteMembershipM } from '../Modules/membershipsModule.js';

export async function getAllMemberships(req, res) {
    try {
        const memberships = await getAllMembershipsM();
        res.status(200).json(memberships);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while fetching memberships.${error}`
        });
    }
}

export async function getMembershipByID(req, res) {
    try {
        const membership = await getMembershipByIDM(req.params.id);
        res.status(200).json(membership);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while fetching the membership.${error}`
        });
    }
}

export async function createMembership(req, res) {
    try {
        const newMembershipObject = req.body;
        const membership = await createMembershipM(newMembershipObject);
        res.status(200).json(membership);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while creating the membership.${error}`
        });
    }
}

export async function updateMembership(req, res) {
    try {
        const id = req.params.id;
        const updateMembershipObject = req.body;
        const membership = await updateMembershipM(id, updateMembershipObject);
        res.status(200).json(membership);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while updating the membership.${error}`
        });
    }
}

export async function deleteMembership(req, res) {
    try {
        await deleteMembershipM(req.params.id);
        res.status(200).json({ message: 'membership deleted successfully' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while deleting the membership.${error}`
        });
    }
}
