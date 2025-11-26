var express = require("express");
var router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

router.post("/", async function (req, res, next) {
  const keyword = req.body.keyword;

  try {
    const blogs = await prisma.blog.findMany({
      where: {
        OR: [
          { title: { contains: keyword } },
          { content: { contains: keyword } },
        ],
      },
    });

    res.render("search", { blogs: blogs, keyword: keyword });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error searching blogs");
  }
});

module.exports = router;
