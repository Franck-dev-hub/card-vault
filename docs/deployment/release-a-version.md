---
name: release-a-version
description: "Steps to ship a version: cut `release/X.Y.Z`, tag rc for preprod, then the final tag."
related:
  - release-flow.md
  - roll-back.md
---

# Release a version

1. Cut `release/X.Y.Z` from `develop`, and push it:

   ```bash
   git switch -c release/X.Y.Z develop && git push -u origin release/X.Y.Z
   ```

2. Tag the pushed commit, and push the tag:

   ```bash
   git tag vX.Y.Z-rc.1 && git push origin vX.Y.Z-rc.1
   ```

   The CI runs on the tag's commit, E2E included.\
   Only if it passes does it build the images and move `:preprod` to them.
3. Push the fixes preprod needs to `release/X.Y.Z`, then tag `vX.Y.Z-rc.2`, and so on.
4. Once preprod is right, put the final tag on the commit of the last rc:

   ```bash
   git tag vX.Y.Z "vX.Y.Z-rc.N^{commit}" && git push origin vX.Y.Z
   ```

   The CI points `:vX.Y.Z` and `:prod` at the images of that rc, without a build.
5. Merge `release/X.Y.Z` into `develop`.

Within 5 minutes, Telegram says the release is live, or that it failed.\
The CI refuses an rc tag outside `release/X.Y.Z`, and a final tag on a commit without an rc of
the same version.
