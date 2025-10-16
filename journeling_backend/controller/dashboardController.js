const User = require("../model/userModel");
const Journal = require("../model/journelingModel");

// Optional: if you track comments separately
// const Comment = require("../model/commentModel");

const getAdminHomePageData = async (req, res) => {
    try {
        // 1️⃣ User Growth (users grouped by month)
        const userGrowth = await User.aggregate([
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    users: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        // Convert month number to name
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const userGrowthData = userGrowth.map(item => ({
            month: monthNames[item._id - 1],
            users: item.users
        }));

        // 2️⃣ Post Trends (journals/posts created in the last 7 days)
        const lastWeek = new Date();
        lastWeek.setDate(lastWeek.getDate() - 7);

        const postTrends = await Journal.aggregate([
            { $match: { createdAt: { $gte: lastWeek } } },
            {
                $group: {
                    _id: { $dayOfWeek: "$createdAt" },
                    posts: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const postTrendsData = postTrends.map(item => ({
            day: days[item._id - 1],
            posts: item.posts
        }));

        // 3️⃣ Recent Activities (simplified for now)
        const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5);
        const recentPosts = await Journal.find().sort({ createdAt: -1 }).limit(5);

        const recentActivities = [
            ...recentUsers.map(u => ({
                type: "signup",
                user: u.username || u.name,
                action: "New user registered",
                time: u.createdAt,
            })),
            ...recentPosts.map(p => ({
                type: "post",
                user: p.authorName || "Anonymous",
                action: "Published a new post/journal",
                time: p.createdAt,
            }))
        ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);

        // 4️⃣ Flagged Content
        const flaggedContent = await Journal.find({ isFlagged: true })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("title authorName createdAt flagReason");

        // 5️⃣ Overview Stats
        const totalUsers = await User.countDocuments();
        const totalPosts = await Journal.countDocuments();
        // const totalComments = await Comment.countDocuments(); // if comments model exists

        res.json({
            stats: {
                totalUsers,
                totalPosts,
                totalComments:0, // replace with real data if available
            },
            userGrowth: userGrowthData,
            postTrends: postTrendsData,
            recentActivities,
            recentPosts,
            flaggedContent,
        });
    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ message: "Failed to load admin dashboard data" });
    }
};

// ✅ Correct module export (no logic changed)
module.exports = { getAdminHomePageData };
