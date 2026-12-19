# history of barge.org and this repository

as recounted by Tim Showalter, October, 2026

## ancestral versions of barge.org

BARGE has been around slightly longer than the Web itself.  The first few
BARGEs were promoted through rec.gambling.  A web site would have been novel.

By BARGE 1997, we had a website.  It appears to have been a one-page affair.
[The Internet Archive
remembers.](https://web.archive.org/web/19971224164342/http://barge.org/)

By 1999, barge.org redirected to conjelco.com, since Chuck Weinstock,
proprietor of ConJelCo, was one of the Organizers.  This practice facilitated
paying for BARGE by credit card, no small feat at the time.  Even tournament
registrations were handled *up front* and over the web.  This remained the case
through several years.  In later iterations, barge.org hosted event info, then
referred people to conjelco.com for registration.  When I (Tim) started
attending BARGE in 2004, this was how it worked.

Registration moved to barge.org after Chuck stepped down as an Organizer after
2009.  During this time, the website was pretty simple, and covered essentially
only the current year.

BARGE, Inc. formed around 2009, and the website started hosting things like
bylaws.  In 2011, we started hosting EMBARGO.  The site started to get more
complicated, and started to host some more stable content from year to year.
In particular, BARGE was now put on formally by BARGE, Inc., in order to make
it easier for casinos to deal with us.  (This was, at least partially, fallout
from the 2006 mess.)

During all of this time, we had a few different ways of hosting content.  Some
file extensions suggest some of it was just "plain" files on a webserver, but
there was a little CGI to handle registrations.  Some half-forgotten URLs,
still occasionally chased by crawlers, suggest PHP and SHTML files.

By 2013, the "Resources" page had appeared, and had the first version of the
[Official BARGE Poker Game
Rulebook](https://web.archive.org/web/20120824020744/http://www.barge.org/rules/).

For BARGE 2015, our 25th event, we had a printed rulebook for our 25-game mixed
game event.  For 2016, we had a 26-game mixed event.

By 2018, the website had gone through a major rewrite.  Barry Kornspan hosted
it on his web host.  The landing page on barge.org got a photo carousel.  Event
winners back to 2001 were posted.  EMBARGO winners were posted, too.  BARGE
history pages decend from this content, as does the Glossary.

The Rulebook (some of the more useful content) was taken over by Chris Mecklin.
He rebuilt it as PDF.  (Chris is a math professor, and as such, the rulebook
was obviously done in LaTeX.)

The website started to atrophy.  Results were consistently posted, and the In
Memoriam page was updated as needed; but no more history was added for
2014-2018, which just said "This year's expanded BARGE was held at Binion's
Casino.  Nothing covered 2019 (which was at Green Valley Ranch) or any of the
post-COVID years.

Chris stopped maintaining the Rulebook after he stopped being involved with
BARGE.  2021 was the last update, and it was available only as PDF.  While this
was indexed by Google, it was hard to link to.

Early in 2024, I (Tim) started trying to figure out how to update the rulebook
with new games and some other maintenance things.  Barry linked to my version
which wasn't hosted on barge.org.  This process was too manual to do more than
once.  I wanted to be able to make ongoing updates, not just occasional.

Cliff Matthews suggested mdbook for the rulebook.  This made it harder to make
a PDF version, but the web version was much improved, but we didn't have a way
of hosting it on barge.org.  For a few months, this was hosted on my GitHub
page, and *linked* to from barge.org.  I found some links still went to the old
rulebook, something of an inevitable consequence of how much content we had and
how it was organized.

In 2024, I also got involved with reviving the chip tradition, starting with
getting a chip site back on the web.  There had previously been one chip
"archive" on pokerart.com through 2011, and another partial one on
bargechips.org briefly.  bargechips.org had expired and was available, so I
bought it and started reviving it.  (Patrick Milligan still had the old
pokerart.com content, of course.)  I wanted to get a site that could support
multiple editors, so I started with a WordPress blog on my shared hosting
provider.  This worked OK, but history suggests we needed to get our site onto
barge.org if we wanted it to last long-term.  The tech committee didn't want to
maintain WordPress in any case.

In late 2024, with the support of Doug Grismore and Dave Low, I decided to
experiment with a grand rewrite of barge.org.  I had a few goals: consistent,
spartan, good-enough look-and-feel. (I am an engineer, I can only make ugly
websites.)  I wanted source control so we could roll back mistakes.  There had
to be a reasonable path towards getting multiple people to be able to update
the site.  I wanted to self-host the rulebook.  And I wanted to be able to
start archiving old event pages.

Doug had a tentative plan to move the BARGE data onto the BARGE server and
hand-maintain the HTML, as he had done for the ATLARGE site, but I thought we
could make a better site.  I looked into static site generators and settled on
Hugo.

I scraped the old barge.org and started importing content by deleting the old
navigation bits.  This took a few weeks, but worked pretty well.

We had an outage in early 2025 with the old web host, but the new site was
ready to go.  So we cut over in early 2025 just before EMBARGO.  Since then,
I've been adding back ancient content and editing some things to hopefully make
them better.  I haphazardly started archiving and hosting some old trip
reports.

I found a way to make a LaTeX PDF rulebook, so we got that, too.

One nice consequence of the rewrite that barge.org looks better on mobile
phones now.  Another bonus: since we moved the site onto a Linux box, we could
start processing logs.  About 2/3 of our traffic identifies as being mobile.
So it's good that our site works well on mobile devices, since being able to
just point people to barge.org while at the table is very convenient.

In early 2026, Doug started talking about hosting the ATLARGE website with
Hugo.  It didn't take too long before it became clear it was just easier to
make the ATLARGE site redirect to the BARGE site.  As of this writing, non-root
from atlargepoker.org *still* don't redirect to barge.org.  (Up until 2006, the
ATLARGE site had a nice template with links to each year.  After 2006, that
wasn't consistently maintained.  When we imported the site, we could make a lot
of that old stuff work again.  We did change the presentation a fair amount in
order to use our standard template, but also be more mobile-friendly.)

## technical

### why git?

git is the current industry standard for version control and has been
dominating over the last 25 years.

Plus, GitHub is free for open-source projects.  We're open source ish.  So we
can still host there, and we do our CI/CD system there as well.  For free!

### why hugo?

There are many static site generators.  Jekyll is one.  For me, I don't like
having to manage a Ruby or node.js.  It was important to me that we be able to
have tools that are easy to set up and maintain.

Hugo has been OK on this front; it has mostly "just worked".  There was one
semi-incompatible upgrade, and then in 2026, I made an additional upgrade to
fork our theme (PaperMod) to make my changes easier to track.

In any case, having a template system that allows us to generate simple, clean,
maintainable HTML has been really pleasant to work with.

### why Markdown?

Most of the site is in Markdown.  Markdown, if you don't look at it much, looks
exactly like "plain text".

Experience suggests people can generally manage Markdown, since it *looks* like
Usenet posts from 1994.

HTML has confused a lot of people since it was new.  But HTML also encourages
people to try and use various blingy features.  These can behave poorly within
a page template; they can also have deleterious effects on a mobile phone.  By
encouraging the use of Markdown, we steer people towards a format that anyone
can edit.

As a bongus, this has made it easy to import some old trip reports.  (In fact,
when we assimilated the ATLARGE site, I fixed a bunch of HTML-encoding errors
in one of Peter Secor's trip reports, probably the first time &lt;g&gt; has
been readable as a "grin" since it was posted to Usenet in 1996).

Encouraging the use of Markdown also lets us apply modern, reactive CSS styles.
We serve essentially one version of our site for both mobile and desktop
devices, with a little bit of CSS trickery to adapt for different screen sizes.

### why not Markdown, sometimes?

Several pages (including the root page, and the Bylaws page) use raw HTML.
This means the Markdown translator wasn't suitable, so we wrote the "guts" of
those pages as HTML fragments.  The reasons are not general.

- In the case of the root page, the photo carousel interacts sligtly badly with
  Markdown.  Rather than fight with it, it was easier just to use raw HTML.
- The Bylaws page use some custom CSS that we can't access via Markdown to
  preserve some style from the document that was imported.
- Several trip reports use HTML because I wanted to preserve them in a form
  closer to how I got them.

One downside of an HTML import is that some cleverness doesn't work.  Like, if
you right-click on most headings within Markdown-based docs, a `#` will appear
to the right.  If you "copy link", you get a link right to that heading.  That
doesn't work with the HTML pages.

In any case, we still use the same outer frame for all of these pages,
preserving our site style, breadcrumbs, and cross-references.

## minification

We haven't turned on minification to try to obscure our HTML or JavaScript.
Why bother?  Everything is compressed anyway, and in the rare case where we
want to debug it, it's easier when it's not obfuscated.

We have some CSS minification, built into Hugo and/or PaperMod.

## linting and indentation

- [Remark](https://github.com/ts4z/remark) can be used to re-indent Markdown.
  Some of our Markdown has been re-indented with this tool.  I wrote it to fix
  up my sins.
- Plinth is linter for Hugo sites, mostly vibe-coded, that I put together to
  enforce best practices.  This will be open-sourced at some point.  It found a
  lot of mistakes I made with maintaining renamed/aliased pages, etc.

## importing other sites to barge.org

If a site doesn't use absolute links, you can drop it into the `static`
directory and move pages to the templating system (`content` directory) one at
a time. Once a static page has its navigation bits removed and is just the
inner core of HTML, it can be managed via Hugo's conventions and benefit from
the standard site template.

For the rulebook (which uses the mdbook template system, for better and for
worse), it just permanently lives in the `static` directory.

Files that appear in both `static` and `content` can have some surprising
"which one wins" questions.
