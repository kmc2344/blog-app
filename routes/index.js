var express = require("express");
var router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();


router.get("/", async function (req, res, next) {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: {
        id: "desc"
      }
    });

    res.render("index", { blogs: blogs });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching blogs");
  }
});


router.post("/create", async function (req, res, next) {
  try {
    await prisma.blog.create({
      data: {
        title: req.body.title,
        content: req.body.content,
        createdAt: req.body.date,
      },
    });
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating blog");
  }
});

module.exports = router;
