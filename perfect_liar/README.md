# The Perfect Liar • Rattle companion
Draft source and proposed AnTT proofs. These have not been compiled or checked.
This small exercise is independent of the browser game.

Request the larger of two unsigned bytes. For (8, 3), 255 satisfies both lower bounds. Requiring the answer to equal one input forces 8. The weak contract admits a wrong answer for 65,025 of 65,536 ordered pairs when implemented as constant 255.

From a bootstrapped checkout of https://github.com/anthropics/rattle follow rattle/README.md for prerequisites. Copy this directory to rattle/examples/perfect_liar. From the rattle directory run

    bazel build //examples/perfect_liar:perfect_liar

Use the default proof-enabled build. Generated proof fields and tactic coverage may require adjustments. See rattle/docs/GUIDE.md and tests/programs/separate/a. A passing build would cover only these byte functions. The puzzle cases are finite JavaScript scenarios.
