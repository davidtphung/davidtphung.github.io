# Source credits and terms

**NLT143 RESEARCH** · [**@davidtphung**](https://x.com/davidtphung)

This graph indexes, selects and relates public scientific records. Its labels, calculations and examples were prepared by NeuroAtlas. Source licenses continue to apply to their respective material. Redistribute the applicable notices, attributions, source links and change descriptions with extracts. Inclusion implies no endorsement.

| Material | Attribution, terms and local changes |
| --- | --- |
| Human and mouse brain templates | Modified components of [Cell Locator](https://github.com/BICCN/cell-locator/releases/tag/0.3.0-2022-07-25), © 2018 Allen Institute. BSD 3-Clause. MNI MRI © 1993–2004 Louis Collins, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University. Grid specifications, selected labels, ontology, face counts and examples. See the Cell Locator and MNI notices. |
| Histology | BigBrain by Amunts et al., Science 2013. Co-registration by Xiao et al., Scientific Data 2019. [BigBrainSym](https://github.com/ataha24/tpl-BigBrainSym) display metadata. The co-registration product is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Original BigBrain material has separate CC BY-NC-SA 4.0 terms. |
| Anatomy ontology candidates | [Uberon contributors](https://github.com/obophenotype/uberon), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Retained candidate cross-references and lexical support classes only. |
| Developmental timeline | J. Gordon Betts et al., OpenStax, Rice University, [Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Topic order, headings and approximate age ranges summarized and linked to examples. See the Origins reader for the research literature. |
| Human gene positions | [GENCODE 48](https://www.gencodegenes.org/human/release_48.html) via [CZI CELLxGENE](https://github.com/chanzuckerberg/single-cell-curation), with MIT notice. Selected canonical nuclear chromosomes and converted coordinate convention. |
| Process annotations | [Gene Ontology Consortium](https://geneontology.org/docs/go-citation-policy/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GO Central human GAF from 22 May 2018 via ELELAB mirror, term labels joined by GO ID. Twelve examples classified by evidence. |
| H01 fragment | Lichtman laboratory, Harvard University and Connectomics at Google. Shapson-Coe et al., Science 2024, [DOI 10.1126/science.adk4858](https://doi.org/10.1126/science.adk4858). [H01 release](https://h01-release.storage.googleapis.com/data.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). C3 lists and tags via Byeongsoo Kang, SYSOFT, [Which H01 is it?](https://github.com/shoo99/which-h01). Separate segmentation crop metadata via [InquilineKea](https://github.com/InquilineKea/spine-neck-tortuosity). Release-specific indexing, overlap counts and segment examples. No source EM imagery. |
| Fly visual pathways | Contains information from [Seven Medulla Column Connectome](https://github.com/janelia-flyem/SevenMedullaColumnConnectome) by Janelia FlyEM, Howard Hughes Medical Institute, made available under the [Open Data Commons Attribution License 1.0](https://opendatacommons.org/licenses/by/1-0/). Related paper by Takemura et al., [PNAS 2015](https://doi.org/10.1073/pnas.1509820112). Selected four body types, retained within-set partner rows, grouped ordered body pairs and calculated two-step routes using the earlier Hackathon snapshot. |
| Human listening | Bellier et al. [PLOS Biology 2023](https://doi.org/10.1371/journal.pbio.3002176), [authors’ release](https://doi.org/10.5281/zenodo.7876019) and [iEEG-NEMAR packaging](https://doi.org/10.82901/nemar.nm000356), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Processed activity envelopes of 55 contacts, metadata for 64 and one descriptive pair. The listening notice has full attribution and changes. No music or original audio. |
| Receptor model | Worldwide Protein Data Bank, [entry 6HUP](https://doi.org/10.2210/pdb6hup/pdb), [article](https://doi.org/10.1038/s41586-018-0832-5), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Human-reference protein ATOM records selected from an engineered model via a pinned mirror. |

Source links, methods, checksums, notices and changes appear in Sources and each study. The release file list is in [manifest.json](manifest.json). Brainweave is the online edition of NeuroAtlas.

## BigBrainSym

```text
Base License (in case no specifics apply)
-----------------------------------------
Publications

For the methods used, and to use the atlas for research purposes, please 
Y. Xiao, V. Fonov, S. Beriault, F.A. Subaie, M.M. Chakravarty, A.F. Sadikot, G. Bruce Pike, and D. Louis Collins, “A dataset of multi-contrast population-averaged brain MRI atlases of a Parkinson’s disease cohort,” accepted in Data in Brief, 2017.
Y. Xiao, V. Fonov, S. Beriault, F.A. Subaie, M.M. Chakravarty, A.F. Sadikot, G. Bruce Pike, and D. Louis Collins, “Multi-contrast unbiased MRI atlas of a Parkinson’s disease population,” International Journal of Computer-Assisted Radiology and Surgery, vol. 10(3), pp. 329-341, 2015.
Y. Xiao, S. Beriault, G. Bruce Pike, and D. Louis Collins, “Multicontrast multiecho FLASH MRI for targeting the subthalamic nucleus,” Magnetic Resonance Imaging, vol. 30, pp. 627-640, 2012.
If you are using the BigBrain atlas co-registration dataset, please refer to the following preprint:

Y. Xiao, J.C. Lau, T. Anderson, J. DeKraker, D. Louis Collins, T. Peters, and A.R. Khan, “Bridging micro and macro: accurate registration of the BigBrain dataset with the MNI PD25 and ICBM152 atlases,” bioRxiv 561118; doi: https://doi.org/10.1101/561118.
If you are using the Big Brain data, please cite the following publication:

Amunts, K. et al.: “BigBrain: An Ultrahigh-Resolution 3D Human Brain Model”, Science (2013) 340 no. 6139 1472-1475, June 2013
Copyright
Copyright (C) 2016,2017,2018 Yiming Xiao, McConnell Brain Imaging Centre,
Montreal Neurological Institute, McGill University.

License
PD25 atlases are distributed under CC BY-NC-SA 3.0 Licence

Dataset for BigBrain co-registration with PD25 and ICBM152 is under CC BY 4.0 Licence. Note that this exception to the existing BigBrain dataset does not alter the general term of the license for the use of BigBrain itself, which is still under CC BY-NC-SA 4.0 License.
```

## CellLocator

```text
CellLocator
-----------

BSD 3-Clause License

Copyright (c) 2018, Allen Institute
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.


Slicer Custom App Template
--------------------------

Copyright (c) Kitware, Inc.

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0.txt

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.


3D Slicer
---------

Licensed under the 3D Slicer Contribution and Software License Agreement. The 3D Slicer license is a BSD style license, with extensions to cover contributions and other issues specific to 3D Slicer. You may obtain a copy of the License at

    https://www.slicer.org/LICENSE

The Software is provided "AS IS" and neither Brigham nor any contributor to the software (each a "Contributor") shall have any obligation to provide maintenance, support, updates, enhancements or modifications thereto. BRIGHAM AND ALL CONTRIBUTORS SPECIFICALLY DISCLAIM ALL EXPRESS AND IMPLIED WARRANTIES OF ANY KIND INCLUDING, BUT NOT LIMITED TO, ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT. IN NO EVENT SHALL BRIGHAM OR ANY CONTRIBUTOR BE LIABLE TO ANY PARTY FOR DIRECT, INDIRECT, SPECIAL, INCIDENTAL, EXEMPLARY OR CONSEQUENTIAL DAMAGES HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY ARISING IN ANY WAY RELATED TO THE SOFTWARE, EVEN IF BRIGHAM OR ANY CONTRIBUTOR HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. TO THE MAXIMUM EXTENT NOT PROHIBITED BY LAW OR REGULATION, YOU FURTHER ASSUME ALL LIABILITY FOR YOUR USE, REPRODUCTION, MAKING OF DERIVATIVE WORKS, DISPLAY, LICENSE OR DISTRIBUTION OF THE SOFTWARE AND AGREE TO INDEMNIFY AND HOLD HARMLESS BRIGHAM AND ALL CONTRIBUTORS FROM AND AGAINST ANY AND ALL CLAIMS, SUITS, ACTIONS, DEMANDS AND JUDGMENTS ARISING THEREFROM.
```

## MNI

```text
Copyright (C) 1993-2004 Louis Collins, McConnell Brain
Imaging Centre, Montreal Neurological Institute, McGill University.
Permission to use, copy, modify, and distribute this software and
its documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies.  The
authors and McGill University make no representations about the
suitability of this software for any purpose.  It is provided "as
is" without express or implied warranty.  The authors are not
responsible for any data loss, equipment damage, property loss, or
injury to subjects or patients resulting from the use or misuse of
this software package.
```

## Uberon

```text
Creative Commons Legal Code

Attribution 3.0 Unported

    CREATIVE COMMONS CORPORATION IS NOT A LAW FIRM AND DOES NOT PROVIDE
    LEGAL SERVICES. DISTRIBUTION OF THIS LICENSE DOES NOT CREATE AN
    ATTORNEY-CLIENT RELATIONSHIP. CREATIVE COMMONS PROVIDES THIS
    INFORMATION ON AN "AS-IS" BASIS. CREATIVE COMMONS MAKES NO WARRANTIES
    REGARDING THE INFORMATION PROVIDED, AND DISCLAIMS LIABILITY FOR
    DAMAGES RESULTING FROM ITS USE.

License

THE WORK (AS DEFINED BELOW) IS PROVIDED UNDER THE TERMS OF THIS CREATIVE
COMMONS PUBLIC LICENSE ("CCPL" OR "LICENSE"). THE WORK IS PROTECTED BY
COPYRIGHT AND/OR OTHER APPLICABLE LAW. ANY USE OF THE WORK OTHER THAN AS
AUTHORIZED UNDER THIS LICENSE OR COPYRIGHT LAW IS PROHIBITED.

BY EXERCISING ANY RIGHTS TO THE WORK PROVIDED HERE, YOU ACCEPT AND AGREE
TO BE BOUND BY THE TERMS OF THIS LICENSE. TO THE EXTENT THIS LICENSE MAY
BE CONSIDERED TO BE A CONTRACT, THE LICENSOR GRANTS YOU THE RIGHTS
CONTAINED HERE IN CONSIDERATION OF YOUR ACCEPTANCE OF SUCH TERMS AND
CONDITIONS.

1. Definitions

 a. "Adaptation" means a work based upon the Work, or upon the Work and
    other pre-existing works, such as a translation, adaptation,
    derivative work, arrangement of music or other alterations of a
    literary or artistic work, or phonogram or performance and includes
    cinematographic adaptations or any other form in which the Work may be
    recast, transformed, or adapted including in any form recognizably
    derived from the original, except that a work that constitutes a
    Collection will not be considered an Adaptation for the purpose of
    this License. For the avoidance of doubt, where the Work is a musical
    work, performance or phonogram, the synchronization of the Work in
    timed-relation with a moving image ("synching") will be considered an
    Adaptation for the purpose of this License.
 b. "Collection" means a collection of literary or artistic works, such as
    encyclopedias and anthologies, or performances, phonograms or
    broadcasts, or other works or subject matter other than works listed
    in Section 1(f) below, which, by reason of the selection and
    arrangement of their contents, constitute intellectual creations, in
    which the Work is included in its entirety in unmodified form along
    with one or more other contributions, each constituting separate and
    independent works in themselves, which together are assembled into a
    collective whole. A work that constitutes a Collection will not be
    considered an Adaptation (as defined above) for the purposes of this
    License.
 c. "Distribute" means to make available to the public the original and
    copies of the Work or Adaptation, as appropriate, through sale or
    other transfer of ownership.
 d. "Licensor" means the individual, individuals, entity or entities that
    offer(s) the Work under the terms of this License.
 e. "Original Author" means, in the case of a literary or artistic work,
    the individual, individuals, entity or entities who created the Work
    or if no individual or entity can be identified, the publisher; and in
    addition (i) in the case of a performance the actors, singers,
    musicians, dancers, and other persons who act, sing, deliver, declaim,
    play in, interpret or otherwise perform literary or artistic works or
    expressions of folklore; (ii) in the case of a phonogram the producer
    being the person or legal entity who first fixes the sounds of a
    performance or other sounds; and, (iii) in the case of broadcasts, the
    organization that transmits the broadcast.
 f. "Work" means the literary and/or artistic work offered under the terms
    of this License including without limitation any production in the
    literary, scientific and artistic domain, whatever may be the mode or
    form of its expression including digital form, such as a book,
    pamphlet and other writing; a lecture, address, sermon or other work
    of the same nature; a dramatic or dramatico-musical work; a
    choreographic work or entertainment in dumb show; a musical
    composition with or without words; a cinematographic work to which are
    assimilated works expressed by a process analogous to cinematography;
    a work of drawing, painting, architecture, sculpture, engraving or
    lithography; a photographic work to which are assimilated works
    expressed by a process analogous to photography; a work of applied
    art; an illustration, map, plan, sketch or three-dimensional work
    relative to geography, topography, architecture or science; a
    performance; a broadcast; a phonogram; a compilation of data to the
    extent it is protected as a copyrightable work; or a work performed by
    a variety or circus performer to the extent it is not otherwise
    considered a literary or artistic work.
 g. "You" means an individual or entity exercising rights under this
    License who has not previously violated the terms of this License with
    respect to the Work, or who has received express permission from the
    Licensor to exercise rights under this License despite a previous
    violation.
 h. "Publicly Perform" means to perform public recitations of the Work and
    to communicate to the public those public recitations, by any means or
    process, including by wire or wireless means or public digital
    performances; to make available to the public Works in such a way that
    members of the public may access these Works from a place and at a
    place individually chosen by them; to perform the Work to the public
    by any means or process and the communication to the public of the
    performances of the Work, including by public digital performance; to
    broadcast and rebroadcast the Work by any means including signs,
    sounds or images.
 i. "Reproduce" means to make copies of the Work by any means including
    without limitation by sound or visual recordings and the right of
    fixation and reproducing fixations of the Work, including storage of a
    protected performance or phonogram in digital form or other electronic
    medium.

2. Fair Dealing Rights. Nothing in this License is intended to reduce,
limit, or restrict any uses free from copyright or rights arising from
limitations or exceptions that are provided for in connection with the
copyright protection under copyright law or other applicable laws.

3. License Grant. Subject to the terms and conditions of this License,
Licensor hereby grants You a worldwide, royalty-free, non-exclusive,
perpetual (for the duration of the applicable copyright) license to
exercise the rights in the Work as stated below:

 a. to Reproduce the Work, to incorporate the Work into one or more
    Collections, and to Reproduce the Work as incorporated in the
    Collections;
 b. to create and Reproduce Adaptations provided that any such Adaptation,
    including any translation in any medium, takes reasonable steps to
    clearly label, demarcate or otherwise identify that changes were made
    to the original Work. For example, a translation could be marked "The
    original work was translated from English to Spanish," or a
    modification could indicate "The original work has been modified.";
 c. to Distribute and Publicly Perform the Work including as incorporated
    in Collections; and,
 d. to Distribute and Publicly Perform Adaptations.
 e. For the avoidance of doubt:

     i. Non-waivable Compulsory License Schemes. In those jurisdictions in
        which the right to collect royalties through any statutory or
        compulsory licensing scheme cannot be waived, the Licensor
        reserves the exclusive right to collect such royalties for any
        exercise by You of the rights granted under this License;
    ii. Waivable Compulsory License Schemes. In those jurisdictions in
        which the right to collect royalties through any statutory or
        compulsory licensing scheme can be waived, the Licensor waives the
        exclusive right to collect such royalties for any exercise by You
        of the rights granted under this License; and,
   iii. Voluntary License Schemes. The Licensor waives the right to
        collect royalties, whether individually or, in the event that the
        Licensor is a member of a collecting society that administers
        voluntary licensing schemes, via that society, from any exercise
        by You of the rights granted under this License.

The above rights may be exercised in all media and formats whether now
known or hereafter devised. The above rights include the right to make
such modifications as are technically necessary to exercise the rights in
other media and formats. Subject to Section 8(f), all rights not expressly
granted by Licensor are hereby reserved.

4. Restrictions. The license granted in Section 3 above is expressly made
subject to and limited by the following restrictions:

 a. You may Distribute or Publicly Perform the Work only under the terms
    of this License. You must include a copy of, or the Uniform Resource
    Identifier (URI) for, this License with every copy of the Work You
    Distribute or Publicly Perform. You may not offer or impose any terms
    on the Work that restrict the terms of this License or the ability of
    the recipient of the Work to exercise the rights granted to that
    recipient under the terms of the License. You may not sublicense the
    Work. You must keep intact all notices that refer to this License and
    to the disclaimer of warranties with every copy of the Work You
    Distribute or Publicly Perform. When You Distribute or Publicly
    Perform the Work, You may not impose any effective technological
    measures on the Work that restrict the ability of a recipient of the
    Work from You to exercise the rights granted to that recipient under
    the terms of the License. This Section 4(a) applies to the Work as
    incorporated in a Collection, but this does not require the Collection
    apart from the Work itself to be made subject to the terms of this
    License. If You create a Collection, upon notice from any Licensor You
    must, to the extent practicable, remove from the Collection any credit
    as required by Section 4(b), as requested. If You create an
    Adaptation, upon notice from any Licensor You must, to the extent
    practicable, remove from the Adaptation any credit as required by
    Section 4(b), as requested.
 b. If You Distribute, or Publicly Perform the Work or any Adaptations or
    Collections, You must, unless a request has been made pursuant to
    Section 4(a), keep intact all copyright notices for the Work and
    provide, reasonable to the medium or means You are utilizing: (i) the
    name of the Original Author (or pseudonym, if applicable) if supplied,
    and/or if the Original Author and/or Licensor designate another party
    or parties (e.g., a sponsor institute, publishing entity, journal) for
    attribution ("Attribution Parties") in Licensor's copyright notice,
    terms of service or by other reasonable means, the name of such party
    or parties; (ii) the title of the Work if supplied; (iii) to the
    extent reasonably practicable, the URI, if any, that Licensor
    specifies to be associated with the Work, unless such URI does not
    refer to the copyright notice or licensing information for the Work;
    and (iv) , consistent with Section 3(b), in the case of an Adaptation,
    a credit identifying the use of the Work in the Adaptation (e.g.,
    "French translation of the Work by Original Author," or "Screenplay
    based on original Work by Original Author"). The credit required by
    this Section 4 (b) may be implemented in any reasonable manner;
    provided, however, that in the case of a Adaptation or Collection, at
    a minimum such credit will appear, if a credit for all contributing
    authors of the Adaptation or Collection appears, then as part of these
    credits and in a manner at least as prominent as the credits for the
    other contributing authors. For the avoidance of doubt, You may only
    use the credit required by this Section for the purpose of attribution
    in the manner set out above and, by exercising Your rights under this
    License, You may not implicitly or explicitly assert or imply any
    connection with, sponsorship or endorsement by the Original Author,
    Licensor and/or Attribution Parties, as appropriate, of You or Your
    use of the Work, without the separate, express prior written
    permission of the Original Author, Licensor and/or Attribution
    Parties.
 c. Except as otherwise agreed in writing by the Licensor or as may be
    otherwise permitted by applicable law, if You Reproduce, Distribute or
    Publicly Perform the Work either by itself or as part of any
    Adaptations or Collections, You must not distort, mutilate, modify or
    take other derogatory action in relation to the Work which would be
    prejudicial to the Original Author's honor or reputation. Licensor
    agrees that in those jurisdictions (e.g. Japan), in which any exercise
    of the right granted in Section 3(b) of this License (the right to
    make Adaptations) would be deemed to be a distortion, mutilation,
    modification or other derogatory action prejudicial to the Original
    Author's honor and reputation, the Licensor will waive or not assert,
    as appropriate, this Section, to the fullest extent permitted by the
    applicable national law, to enable You to reasonably exercise Your
    right under Section 3(b) of this License (right to make Adaptations)
    but not otherwise.

5. Representations, Warranties and Disclaimer

UNLESS OTHERWISE MUTUALLY AGREED TO BY THE PARTIES IN WRITING, LICENSOR
OFFERS THE WORK AS-IS AND MAKES NO REPRESENTATIONS OR WARRANTIES OF ANY
KIND CONCERNING THE WORK, EXPRESS, IMPLIED, STATUTORY OR OTHERWISE,
INCLUDING, WITHOUT LIMITATION, WARRANTIES OF TITLE, MERCHANTIBILITY,
FITNESS FOR A PARTICULAR PURPOSE, NONINFRINGEMENT, OR THE ABSENCE OF
LATENT OR OTHER DEFECTS, ACCURACY, OR THE PRESENCE OF ABSENCE OF ERRORS,
WHETHER OR NOT DISCOVERABLE. SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION
OF IMPLIED WARRANTIES, SO SUCH EXCLUSION MAY NOT APPLY TO YOU.

6. Limitation on Liability. EXCEPT TO THE EXTENT REQUIRED BY APPLICABLE
LAW, IN NO EVENT WILL LICENSOR BE LIABLE TO YOU ON ANY LEGAL THEORY FOR
ANY SPECIAL, INCIDENTAL, CONSEQUENTIAL, PUNITIVE OR EXEMPLARY DAMAGES
ARISING OUT OF THIS LICENSE OR THE USE OF THE WORK, EVEN IF LICENSOR HAS
BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

7. Termination

 a. This License and the rights granted hereunder will terminate
    automatically upon any breach by You of the terms of this License.
    Individuals or entities who have received Adaptations or Collections
    from You under this License, however, will not have their licenses
    terminated provided such individuals or entities remain in full
    compliance with those licenses. Sections 1, 2, 5, 6, 7, and 8 will
    survive any termination of this License.
 b. Subject to the above terms and conditions, the license granted here is
    perpetual (for the duration of the applicable copyright in the Work).
    Notwithstanding the above, Licensor reserves the right to release the
    Work under different license terms or to stop distributing the Work at
    any time; provided, however that any such election will not serve to
    withdraw this License (or any other license that has been, or is
    required to be, granted under the terms of this License), and this
    License will continue in full force and effect unless terminated as
    stated above.

8. Miscellaneous

 a. Each time You Distribute or Publicly Perform the Work or a Collection,
    the Licensor offers to the recipient a license to the Work on the same
    terms and conditions as the license granted to You under this License.
 b. Each time You Distribute or Publicly Perform an Adaptation, Licensor
    offers to the recipient a license to the original Work on the same
    terms and conditions as the license granted to You under this License.
 c. If any provision of this License is invalid or unenforceable under
    applicable law, it shall not affect the validity or enforceability of
    the remainder of the terms of this License, and without further action
    by the parties to this agreement, such provision shall be reformed to
    the minimum extent necessary to make such provision valid and
    enforceable.
 d. No term or provision of this License shall be deemed waived and no
    breach consented to unless such waiver or consent shall be in writing
    and signed by the party to be charged with such waiver or consent.
 e. This License constitutes the entire agreement between the parties with
    respect to the Work licensed here. There are no understandings,
    agreements or representations with respect to the Work not specified
    here. Licensor shall not be bound by any additional provisions that
    may appear in any communication from You. This License may not be
    modified without the mutual written agreement of the Licensor and You.
 f. The rights granted under, and the subject matter referenced, in this
    License were drafted utilizing the terminology of the Berne Convention
    for the Protection of Literary and Artistic Works (as amended on
    September 28, 1979), the Rome Convention of 1961, the WIPO Copyright
    Treaty of 1996, the WIPO Performances and Phonograms Treaty of 1996
    and the Universal Copyright Convention (as revised on July 24, 1971).
    These rights and subject matter take effect in the relevant
    jurisdiction in which the License terms are sought to be enforced
    according to the corresponding provisions of the implementation of
    those treaty provisions in the applicable national law. If the
    standard suite of rights granted under applicable copyright law
    includes additional rights not granted under this License, such
    additional rights are deemed to be included in the License; this
    License is not intended to restrict the license of any rights under
    applicable law.


Creative Commons Notice

    Creative Commons is not a party to this License, and makes no warranty
    whatsoever in connection with the Work. Creative Commons will not be
    liable to You or any party on any legal theory for any damages
    whatsoever, including without limitation any general, special,
    incidental or consequential damages arising in connection to this
    license. Notwithstanding the foregoing two (2) sentences, if Creative
    Commons has expressly identified itself as the Licensor hereunder, it
    shall have all rights and obligations of Licensor.

    Except for the limited purpose of indicating to the public that the
    Work is licensed under the CCPL, Creative Commons does not authorize
    the use by either party of the trademark "Creative Commons" or any
    related trademark or logo of Creative Commons without the prior
    written consent of Creative Commons. Any permitted use will be in
    compliance with Creative Commons' then-current trademark usage
    guidelines, as may be published on its website or otherwise made
    available upon request from time to time. For the avoidance of doubt,
    this trademark restriction does not form part of this License.

    Creative Commons may be contacted at https://creativecommons.org/.
```

## three

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## @fontsource-variable/inter

```text
Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

## @fontsource/ibm-plex-mono

```text
Copyright © 2017 IBM Corp. with Reserved Font Name "Plex"

This Font Software is licensed under the SIL Open Font License, Version 1.1.

This license is copied below, and is also available with a FAQ at: http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

## Allen Institute · human cell model package

```text
Single-cell all-active models of human neocortical neurons with detailed morphology simulating the extracellular action potential waveform and biophysics
https://github.com/AllenInstitute/Human_all_active_models_EAP/tree/750e7840cc1a9eb32492c924e79609a85a893b8a
Source reconstruction SWCs bundled in the public Allen model package. Numeric rows only. Display lines connect declared parent samples. Soma and radii are approximations.

Allen Institute Software License - This software license is the 2-clause BSD
license plus a third clause that prohibits redistribution for commercial
purposes without further permission.

Copyright 2020. Allen Institute. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice,
this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
this list of conditions and the following disclaimer in the documentation
and/or other materials provided with the distribution.

3. Redistributions for commercial purposes are not permitted without the
Allen Institute's written permission.
For purposes of this license, commercial purposes is the incorporation of the
Allen Institute's software into anything for which you will charge fees or
other compensation. Contact terms@alleninstitute.org for commercial licensing
opportunities.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
POSSIBILITY OF SUCH DAMAGE.
```

## H01 · local geometry

```text
Lichtman laboratory, Harvard University and Connectomics at Google
Shapson-Coe A, Januszewski M, Berger DR, et al. A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution. Science 384, eadk4858 (2024).
https://doi.org/10.1126/science.adk4858
CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/
Public GitHub repackagings verified against their pinned checksums. Original cloud bucket access was unavailable. The H01 license follows the two upstream data notices.
Byeongsoo Kang (SYSOFT). Which H01 is it? Code, saved outputs and supplementary data. v1.0.0 (2026).
https://github.com/shoo99/which-h01/tree/600cf2303faa37dede356845d85d6c8290f754fb
All rows retained. post is absolute XYZ nm, pre is the presynaptic segment list, id is the release-specific annotation ID. Kang maps type 2 to exc and other codes to inh and estimates somaNm by mean shift on mesh vertices. Distances are Euclidean to this estimate. The viewer draws markers only.
InquilineKea. Dendritic spine neck: when does tortuosity change a signal? H01 cutouts only. The upstream secondary extraction is AI-assisted and preliminary. No simulations or claims from its models are included.
https://github.com/InquilineKea/spine-neck-tortuosity/tree/e861486f08baed8663dcb1c02dab3a841cc199c2
Binary mask sections preserve the supplied voxels. A smoothed and simplified isosurface represents each crop for display. Centre marker represents the supplied post voxel and is drawn through the mesh. No electrical or functional data.
```

## GABA-A · local geometry

```text
GABA-A receptor α1β3γ2L · PDB 6HUP · 7, 2024-11-13 · CC0-1.0
Engineered. Display limited to protein ATOM records within human DBREF ranges.
https://doi.org/10.2210/pdb6hup/pdb
https://doi.org/10.1038/s41586-018-0832-5
```

## HCP1065 · pathways and aggregate tract-to-region matrix

```text
# HCP1065 population tractography and tract-to-region table

**Fang-Cheng Yeh**, *Population-based tract-to-region connectome of the human brain and its hierarchical topology*, Nature Communications 13, 4933 (2022). [Paper](https://doi.org/10.1038/s41467-022-32595-4). [Author’s description and terms](https://github.com/frankyeh/Brain-Data/blob/183e0d26911b26ab712f2f4889ad999e69db8164/hcp_trk_atlas.md). [HCP1065 atlas release](https://github.com/data-others/atlas/releases/tag/hcp1065).

The atlas and tract-to-region connectome, and Brainweave’s adaptations of those data, are available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Retain attribution, indicate modifications and share adaptations of this material under the same terms. The license on other independent material in the reader is unchanged. No endorsement is implied.

NLT143 RESEARCH / @davidtphung, 2026-12-28. Converted the group streamline coordinates from TrackVis to RAS mm in ICBM 2009a nonlinear asymmetric space. Repacked the curves with their source order, sampled an overview, computed polyline lengths and compared the paths to separate published volume masks. Transcribed the aggregate workbook to numbers and labels. Shared spelling is identified separately from missing mappings. Display colors, picks and projections were added for exploration.

## Human Connectome Project credit

Data were provided by the Human Connectome Project, WU-Minn Consortium (Principal Investigators David Van Essen and Kamil Uğurbil, 1U54MH091657) funded by the 16 NIH Institutes and Centers that support the NIH Blueprint for Neuroscience Research and by the McDonnell Center for Systems Neuroscience at Washington University.

See [HCP open access terms](https://www.humanconnectome.org/study/hcp-young-adult/document/wu-minn-hcp-consortium-open-access-data-use-terms), [Van Essen et al. 2013](https://doi.org/10.1016/j.neuroimage.2013.05.041) and [Sotiropoulos et al. 2013](https://doi.org/10.1016/j.neuroimage.2013.05.057). The release used here is an aggregate derived atlas. It contains no redistributed participant-level HCP series. Do not attempt re-identification.
```

## Developmental expression · Allen Institute and BICAN

```text
# Developmental expression tables

**Allen Institute, 2017.** C. Edelson and J. Miller. [Fetal Human Brain Atlas expression data, fetdata](https://github.com/AllenInstitute/fetdata/tree/0f2b6c45b6de9d862106ca9b54ac9bc443e415aa) and [BrainSpan expression data, brspdata](https://github.com/AllenInstitute/brspdata/tree/1f0df525b6339f6c5cfb31ef123b5ea30cb8a91d), each package version 0.0.0.9000, GNU GPL version 2. [Original project](https://www.brainspan.org/). [Contributing reference on developmental transcriptomics](https://doi.org/10.1038/nature10523). [Prenatal atlas reference](https://doi.org/10.1038/nature13185).

Brainweave, NLT143 RESEARCH, 2026-12-28. We grouped normalized numerical profiles by age or tissue, calculated means, dispersion and coverage, compared directions across assays, checked those directions after leaving out each shared age, estimated the agreement and coverage of a selective prediction rule, encoded separate compressed matrices, and preserved gaps. We did not publish subject identifiers, individual-level tables, diagnoses or personal histories. The data adapters and adaptations of the two Allen package tables are distributed under **GNU GPL version 2**, without warranty. The growth browser has a download of the corresponding adapter source, build instructions, full license, exact upstream open-source file URLs and input checksums. The source registry gives versions and limits. This notice does not relicense independent materials in the collection.

**UTHealth-Data-Science, 2023.** [BICAN Specimen Portal Metadata](https://github.com/UTHealth-Data-Science/bican_specimen_portal_metadata/tree/3342433b542442f56813fae38f6df986531271ed), GQGroup at UTHealth and BICAN collaborators. NIH U24MH130988. MIT. We selected the Developmental Human Brain Atlas namespace, joined the two vocabulary lists by ID and retained unambiguous, case-sensitive code matches. Preserve the MIT notice.

These are human aggregate research summaries. Tissue composition, annotation and measurement technologies change. A code match gives no spatial registration. Do not use the data for re-identification or clinical decisions. No funder, research group or institution endorses the reader.


MIT License

Copyright (c) 2023 UTHealth-Data-Science

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


                    GNU GENERAL PUBLIC LICENSE
                       Version 2, June 1991

 Copyright (C) 1989, 1991 Free Software Foundation, Inc.,
 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The licenses for most software are designed to take away your
freedom to share and change it.  By contrast, the GNU General Public
License is intended to guarantee your freedom to share and change free
software--to make sure the software is free for all its users.  This
General Public License applies to most of the Free Software
Foundation's software and to any other program whose authors commit to
using it.  (Some other Free Software Foundation software is covered by
the GNU Lesser General Public License instead.)  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
this service if you wish), that you receive source code or can get it
if you want it, that you can change the software or use pieces of it
in new free programs; and that you know you can do these things.

  To protect your rights, we need to make restrictions that forbid
anyone to deny you these rights or to ask you to surrender the rights.
These restrictions translate to certain responsibilities for you if you
distribute copies of the software, or if you modify it.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must give the recipients all the rights that
you have.  You must make sure that they, too, receive or can get the
source code.  And you must show them these terms so they know their
rights.

  We protect your rights with two steps: (1) copyright the software, and
(2) offer you this license which gives you legal permission to copy,
distribute and/or modify the software.

  Also, for each author's protection and ours, we want to make certain
that everyone understands that there is no warranty for this free
software.  If the software is modified by someone else and passed on, we
want its recipients to know that what they have is not the original, so
that any problems introduced by others will not reflect on the original
authors' reputations.

  Finally, any free program is threatened constantly by software
patents.  We wish to avoid the danger that redistributors of a free
program will individually obtain patent licenses, in effect making the
program proprietary.  To prevent this, we have made it clear that any
patent must be licensed for everyone's free use or not licensed at all.

  The precise terms and conditions for copying, distribution and
modification follow.

                    GNU GENERAL PUBLIC LICENSE
   TERMS AND CONDITIONS FOR COPYING, DISTRIBUTION AND MODIFICATION

  0. This License applies to any program or other work which contains
a notice placed by the copyright holder saying it may be distributed
under the terms of this General Public License.  The "Program", below,
refers to any such program or work, and a "work based on the Program"
means either the Program or any derivative work under copyright law:
that is to say, a work containing the Program or a portion of it,
either verbatim or with modifications and/or translated into another
language.  (Hereinafter, translation is included without limitation in
the term "modification".)  Each licensee is addressed as "you".

Activities other than copying, distribution and modification are not
covered by this License; they are outside its scope.  The act of
running the Program is not restricted, and the output from the Program
is covered only if its contents constitute a work based on the
Program (independent of having been made by running the Program).
Whether that is true depends on what the Program does.

  1. You may copy and distribute verbatim copies of the Program's
source code as you receive it, in any medium, provided that you
conspicuously and appropriately publish on each copy an appropriate
copyright notice and disclaimer of warranty; keep intact all the
notices that refer to this License and to the absence of any warranty;
and give any other recipients of the Program a copy of this License
along with the Program.

You may charge a fee for the physical act of transferring a copy, and
you may at your option offer warranty protection in exchange for a fee.

  2. You may modify your copy or copies of the Program or any portion
of it, thus forming a work based on the Program, and copy and
distribute such modifications or work under the terms of Section 1
above, provided that you also meet all of these conditions:

    a) You must cause the modified files to carry prominent notices
    stating that you changed the files and the date of any change.

    b) You must cause any work that you distribute or publish, that in
    whole or in part contains or is derived from the Program or any
    part thereof, to be licensed as a whole at no charge to all third
    parties under the terms of this License.

    c) If the modified program normally reads commands interactively
    when run, you must cause it, when started running for such
    interactive use in the most ordinary way, to print or display an
    announcement including an appropriate copyright notice and a
    notice that there is no warranty (or else, saying that you provide
    a warranty) and that users may redistribute the program under
    these conditions, and telling the user how to view a copy of this
    License.  (Exception: if the Program itself is interactive but
    does not normally print such an announcement, your work based on
    the Program is not required to print an announcement.)

These requirements apply to the modified work as a whole.  If
identifiable sections of that work are not derived from the Program,
and can be reasonably considered independent and separate works in
themselves, then this License, and its terms, do not apply to those
sections when you distribute them as separate works.  But when you
distribute the same sections as part of a whole which is a work based
on the Program, the distribution of the whole must be on the terms of
this License, whose permissions for other licensees extend to the
entire whole, and thus to each and every part regardless of who wrote it.

Thus, it is not the intent of this section to claim rights or contest
your rights to work written entirely by you; rather, the intent is to
exercise the right to control the distribution of derivative or
collective works based on the Program.

In addition, mere aggregation of another work not based on the Program
with the Program (or with a work based on the Program) on a volume of
a storage or distribution medium does not bring the other work under
the scope of this License.

  3. You may copy and distribute the Program (or a work based on it,
under Section 2) in object code or executable form under the terms of
Sections 1 and 2 above provided that you also do one of the following:

    a) Accompany it with the complete corresponding machine-readable
    source code, which must be distributed under the terms of Sections
    1 and 2 above on a medium customarily used for software interchange; or,

    b) Accompany it with a written offer, valid for at least three
    years, to give any third party, for a charge no more than your
    cost of physically performing source distribution, a complete
    machine-readable copy of the corresponding source code, to be
    distributed under the terms of Sections 1 and 2 above on a medium
    customarily used for software interchange; or,

    c) Accompany it with the information you received as to the offer
    to distribute corresponding source code.  (This alternative is
    allowed only for noncommercial distribution and only if you
    received the program in object code or executable form with such
    an offer, in accord with Subsection b above.)

The source code for a work means the preferred form of the work for
making modifications to it.  For an executable work, complete source
code means all the source code for all modules it contains, plus any
associated interface definition files, plus the scripts used to
control compilation and installation of the executable.  However, as a
special exception, the source code distributed need not include
anything that is normally distributed (in either source or binary
form) with the major components (compiler, kernel, and so on) of the
operating system on which the executable runs, unless that component
itself accompanies the executable.

If distribution of executable or object code is made by offering
access to copy from a designated place, then offering equivalent
access to copy the source code from the same place counts as
distribution of the source code, even though third parties are not
compelled to copy the source along with the object code.

  4. You may not copy, modify, sublicense, or distribute the Program
except as expressly provided under this License.  Any attempt
otherwise to copy, modify, sublicense or distribute the Program is
void, and will automatically terminate your rights under this License.
However, parties who have received copies, or rights, from you under
this License will not have their licenses terminated so long as such
parties remain in full compliance.

  5. You are not required to accept this License, since you have not
signed it.  However, nothing else grants you permission to modify or
distribute the Program or its derivative works.  These actions are
prohibited by law if you do not accept this License.  Therefore, by
modifying or distributing the Program (or any work based on the
Program), you indicate your acceptance of this License to do so, and
all its terms and conditions for copying, distributing or modifying
the Program or works based on it.

  6. Each time you redistribute the Program (or any work based on the
Program), the recipient automatically receives a license from the
original licensor to copy, distribute or modify the Program subject to
these terms and conditions.  You may not impose any further
restrictions on the recipients' exercise of the rights granted herein.
You are not responsible for enforcing compliance by third parties to
this License.

  7. If, as a consequence of a court judgment or allegation of patent
infringement or for any other reason (not limited to patent issues),
conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot
distribute so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you
may not distribute the Program at all.  For example, if a patent
license would not permit royalty-free redistribution of the Program by
all those who receive copies directly or indirectly through you, then
the only way you could satisfy both it and this License would be to
refrain entirely from distribution of the Program.

If any portion of this section is held invalid or unenforceable under
any particular circumstance, the balance of the section is intended to
apply and the section as a whole is intended to apply in other
circumstances.

It is not the purpose of this section to induce you to infringe any
patents or other property right claims or to contest validity of any
such claims; this section has the sole purpose of protecting the
integrity of the free software distribution system, which is
implemented by public license practices.  Many people have made
generous contributions to the wide range of software distributed
through that system in reliance on consistent application of that
system; it is up to the author/donor to decide if he or she is willing
to distribute software through any other system and a licensee cannot
impose that choice.

This section is intended to make thoroughly clear what is believed to
be a consequence of the rest of this License.

  8. If the distribution and/or use of the Program is restricted in
certain countries either by patents or by copyrighted interfaces, the
original copyright holder who places the Program under this License
may add an explicit geographical distribution limitation excluding
those countries, so that distribution is permitted only in or among
countries not thus excluded.  In such case, this License incorporates
the limitation as if written in the body of this License.

  9. The Free Software Foundation may publish revised and/or new versions
of the General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

Each version is given a distinguishing version number.  If the Program
specifies a version number of this License which applies to it and "any
later version", you have the option of following the terms and conditions
either of that version or of any later version published by the Free
Software Foundation.  If the Program does not specify a version number of
this License, you may choose any version ever published by the Free Software
Foundation.

  10. If you wish to incorporate parts of the Program into other free
programs whose distribution conditions are different, write to the author
to ask for permission.  For software which is copyrighted by the Free
Software Foundation, write to the Free Software Foundation; we sometimes
make exceptions for this.  Our decision will be guided by the two goals
of preserving the free status of all derivatives of our free software and
of promoting the sharing and reuse of software generally.

                            NO WARRANTY

  11. BECAUSE THE PROGRAM IS LICENSED FREE OF CHARGE, THERE IS NO WARRANTY
FOR THE PROGRAM, TO THE EXTENT PERMITTED BY APPLICABLE LAW.  EXCEPT WHEN
OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS AND/OR OTHER PARTIES
PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED
OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.  THE ENTIRE RISK AS
TO THE QUALITY AND PERFORMANCE OF THE PROGRAM IS WITH YOU.  SHOULD THE
PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF ALL NECESSARY SERVICING,
REPAIR OR CORRECTION.

  12. IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MAY MODIFY AND/OR
REDISTRIBUTE THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES,
INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING
OUT OF THE USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED
TO LOSS OF DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY
YOU OR THIRD PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER
PROGRAMS), EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE
POSSIBILITY OF SUCH DAMAGES.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
convey the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software; you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation; either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License along
    with this program; if not, write to the Free Software Foundation, Inc.,
    51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.

Also add information on how to contact you by electronic and paper mail.

If the program is interactive, make it output a short notice like this
when it starts in an interactive mode:

    Gnomovision version 69, Copyright (C) year name of author
    Gnomovision comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, the commands you use may
be called something other than `show w' and `show c'; they could even be
mouse-clicks or menu items--whatever suits your program.

You should also get your employer (if you work as a programmer) or your
school, if any, to sign a "copyright disclaimer" for the program, if
necessary.  Here is a sample; alter the names:

  Yoyodyne, Inc., hereby disclaims all copyright interest in the program
  `Gnomovision' (which makes passes at compilers) written by James Hacker.

  <signature of Ty Coon>, 1 April 1989
  Ty Coon, President of Vice

This General Public License does not permit incorporating your program into
proprietary programs.  If your program is a subroutine library, you may
consider it more useful to permit linking proprietary applications with the
library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.
```

## CRL-2025 · Group fetal MRI and segmentations

```text
# CRL fetal brain atlas · research and education

**NLT143 RESEARCH** · 2026-12-28 UTC · Human · Population templates, gestational weeks 21–37

## Source and rights

Computational Radiology Laboratory, Boston Children's Hospital, Gholipour and colleagues. [CRL-2025 T2W Atlas, Harvard Dataverse](https://doi.org/10.7910/DVN/QOO75G). Available under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The accompanying data README explicitly licenses these files under CC BY 4.0, requests the deposit DOI and the following two works and identifies the reconstruction method.

- Bagheri M, Velasco-Annis C, Wang J, Faghihpirayesh R, Khan S, Calixto C, Jaimes C, Vasung L, Ouaalam A, Afacan O, Warfield SK (2025). [An MRI Atlas of the Human Fetal Brain. Reference and Segmentation Tools for Fetal Brain MRI Analysis](https://arxiv.org/abs/2508.15034). arXiv 2508.15034.
- Gholipour A, Rollins CK, Velasco-Annis C et al. (2017). [A normative spatiotemporal MRI atlas of the fetal brain for automatic segmentation and analysis of early brain growth](https://doi.org/10.1038/s41598-017-00525-w). Scientific Reports 7, 476.
- Schuh et al. (2018). [Unbiased construction of a temporally consistent morphological atlas of neonatal brain development](https://doi.org/10.1101/251512). bioRxiv. MIRTK construct-atlas.

Access used the [pinned public mirror](https://github.com/embryogenesis/crl-2025-fetal-brain-atlas/tree/245700363c524044a40e6aaf527c85e4e609f2ef). See the [source authors' README](https://raw.githubusercontent.com/embryogenesis/crl-2025-fetal-brain-atlas/245700363c524044a40e6aaf527c85e4e609f2ef/data/README.txt) and [manifest](https://raw.githubusercontent.com/embryogenesis/crl-2025-fetal-brain-atlas/245700363c524044a40e6aaf527c85e4e609f2ef/MANIFEST.json). Direct Dataverse API access was unavailable in the build environment. The source files name 194 reconstructed images. The mirror reports 159 contributors. Per-week participant counts and individual trajectories are unknown.

## Changes and limitations

Brainweave uses the supplied weekly T2-weighted templates and discrete segmentation volumes. Visualization, coordinate conversions, label summaries and comparisons are adaptations by NLT143 RESEARCH. All weekly templates are MODELED from group scans. Their voxel dimensions describe sampling. The maps do not measure individual growth, cellular events, brain function, disease or outcomes. No patient scans, service for individual inputs or cross-atlas registration are included.

These materials are supplied for research, without warranty. The original authors, distributors and Brainweave make no guarantees as to accuracy or usefulness and accept no liability for results, damages or derivative use to the extent allowed by law. There is no endorsement and no medical or diagnostic use.
```

## H01 · 104 segments and sampled cutouts

```text
H01 data attribution · Brainweave · NLT143 RESEARCH

Homo sapiens. One temporal cortex fragment from one patient. Release 20210601, proofread_104. MODELED segmentations and site annotations derived from serial electron microscopy. No raw micrographs, private records or clinical metadata. Research and education only.

Shapson-Coe A, Januszewski M, Berger DR, et al. A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution. Science 384, eadk4858 (2024). Harvard University, Lichtman laboratory and Connectomics at Google.
https://doi.org/10.1126/science.adk4858
https://h01-release.storage.googleapis.com/landing.html
https://storage.googleapis.com/h01-release/data/20210601/proofread_104/synapse_locations.csv

H01 geometry and annotations under Creative Commons Attribution 4.0 International.
https://creativecommons.org/licenses/by/4.0/

The acquired copy is from InquilineKea, Dendritic spine neck, when does tortuosity change a signal? Revision e861486f08baed8663dcb1c02dab3a841cc199c2. The upstream secondary analysis is preliminary and AI-assisted. Only H01 annotation coordinates, segment identifiers, source metadata and sampled binary masks were used. No upstream code was run. No simulations from that work are reproduced.
https://github.com/InquilineKea/spine-neck-tortuosity/tree/e861486f08baed8663dcb1c02dab3a841cc199c2/h01_data

Changes by Brainweave on 2026-12-28 UTC include lossless repacking, table indexes, derived counts, an internal position check, fitted display surfaces, false color, physical coordinates and a separate prediction experiment. All original CSV rows are retained. Contact roles refer to the listed segment. A connected partner, physiological sign, spatial registration to a whole-brain reference and correspondence with any molecular model remain GAP. No endorsement implied.
```

## Atomic lens · PDB 6HUP

```text
One engineered human receptor with a llama MB38 binder, revision 7, 2024-11-13. CC0. MODELED coordinates fitted to EMD-0283, 3.58 Å. https://doi.org/10.2210/pdb6hup/pdb · https://doi.org/10.1038/s41586-018-0832-5
```

## H01 · anatomy and contact patterns

```text
# H01 · geometry, annotations and derived views

**Lichtman laboratory at Harvard University and Connectomics at Google.** H01 human temporal cortex, one fragment from one patient. Shapson-Coe A, Januszewski M, Berger DR, et al. *A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution.* Science 384, eadk4858 (2024). https://doi.org/10.1126/science.adk4858

The released data and these derived data use **CC BY 4.0** under the upstream notices. Retain the credits, links and description of changes. No endorsement is implied. The original data page and bucket were inaccessible during this audit. No blog images or article figures are included.

- https://h01-release.storage.googleapis.com/data.html
- https://creativecommons.org/licenses/by/4.0/
- BAI LocalConnectome by BaxterAI. H01 somas.csv, identified as gs://h01-release/data/20210601/c3/tables/somas.csv. Public copy at https://github.com/bairesearch/LocalConnectome/tree/994b386a0b12a95e1cd7dde20d29d2fadfcf8bda/datasetsH01
- Byeongsoo Kang, SYSOFT. *Which H01 is it? Code, saved outputs and supplementary data*, v1.0.0. C3 property file, proofread comparison, post endpoints and classes. https://github.com/shoo99/which-h01/tree/600cf2303faa37dede356845d85d6c8290f754fb
- Byeongsoo Kang. *KBrain Map numbers*, v1.1.0. https://doi.org/10.5281/zenodo.25125914 and https://github.com/shoo99/kbrain-map-numbers/tree/68dc7427f605a7dee16c856c35e7a73c28cb06da . Secondary readings of the paper and gallery. See the whorled-axon card correction dated 2026-12-12.
- InquilineKea. H01 proofread_104 position table and sampled binary segmentation masks in https://github.com/InquilineKea/spine-neck-tortuosity/tree/e861486f08baed8663dcb1c02dab3a841cc199c2 . The secondary extraction is preliminary and AI-assisted. No simulated electrical effects used.
- SynAnno Contributors, PytorchConnectomics. H01 materialization table at https://github.com/PytorchConnectomics/SynAnno/tree/02968bbe3615b69f0e92d6d9a8f1e5231db068fa/h01 . Original H01 upstream release unknown. The materialization may use different inputs from proofread_104.
- Andre Arigony Souto. NeuroAR neuron1.glb at https://github.com/arigony/neuron/tree/863e30ff581d07a4a50b4a388b59eec651596e74 . Local vertex coordinates only. No scene transform, source colors or biological scale used.

Changes by Brainweave include extraction of permitted fields, categorical grouping, physical conversion where documented, neighbor counts, reversible field comparisons, pair grouping, role checks, isolated mask sections, display-only surface simplification and stylized color. Every source has separate identifiers and limitations. These products contain no new anatomical registration.

## Wrapper licenses

The wrapper software of the BAI, NeuroAR and SynAnno repositories uses the MIT License. No upstream analysis code is distributed with the data.

MIT License

Copyright (c) 2021-2023 baxterai
Copyright (c) 2026 ANDRE ARIGONY SOUTO
Copyright (c) 2021 -- 2022 SynAnno Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Cortical explorer · terms and scope

```text
Brainweave · Cortical explorer and change record
NLT143 RESEARCH · 29 December 2026 UTC

The teaching column uses ten human model reconstructions from the Allen Institute, rigidly placed three times for display. Donor count is unknown. Only two source layers are represented. Attribution, version and full terms accompany the SWC files. The Allen Institute software license restricts commercial redistribution. The column has no measured synapses between placements.
https://github.com/AllenInstitute/Human_all_active_models_EAP/tree/750e7840cc1a9eb32492c924e79609a85a893b8a

H01 is one human temporal-cortex fragment from one patient. Credit to the Lichtman laboratory at Harvard and Connectomics at Google. CC BY 4.0. Changes include excluding missing coordinates, grouping roles, indexing a June prediction set separately and computing local open surfaces of a sampled binary segmentation. Rendered diameters, lighting and display colors are stylized. See the H01 notices for secondary contributions.
https://doi.org/10.1126/science.adk4858
https://creativecommons.org/licenses/by/4.0/

Contains information from the Seven Medulla Column Connectome, Janelia FlyEM, Howard Hughes Medical Institute, under the Open Data Commons Attribution License 1.0. Changes include grouping selected skeletons, coordinate scaling to micrometers and indexing original directed partner annotations. One Drosophila medulla volume. See the separate notices for the independent adult and larval reference labels.
https://github.com/janelia-flyem/SevenMedullaColumnConnectome/tree/439778c13728a1314956d65579b33b73a9268bf4
https://opendatacommons.org/licenses/by/1-0/

Archive results are limited to descriptions and derived checks. No private implant connectome, proprietary Neuralink volume or personal health record is included. A public mention of an electrode or target provides no neuronal wiring. H01, Allen and the fly studies remain unregistered to one another. The versioned rendering, timing and proposal logs describe software operations. They do not change the underlying biological evidence.
```

## Ito 2014 · Adult fly half-brain labels

```text
# Ito half-brain · Credit and permitted use

**Source** · Ito K, Shinomiya K, Ito M, Armstrong JD, Boyan G, Hartenstein V, Harzsch S, Heisenberg M, Homberg U, Jenett A, Keshishian H, Restifo LL, Rössler W, Simpson JH, Strausfeld NJ, Strauss R, Vosshall LB and the Insect Brain Name Working Group. [A systematic nomenclature for the insect brain](https://doi.org/10.1016/j.neuron.2013.12.017). *Neuron* 81(4), 755–765 (2014). The [publisher's original credit](source/LICENSE-NOTES.md) and [acquisition notes](source/readme.txt) are included.

**Distributor** · Virtual Fly Brain, [Drosophila adult half-brain tricolor template, neuropils and fibre bundles](https://github.com/VirtualFlyBrain/DrosAdultHalfBRAINdomains/tree/116a2eef9988d3925b0f7dae9bc507c1d272b5f6). Ito2014, VFB_00030786. This use implies no endorsement. No warranty is given.

## Source files

The original dataset remains under the publisher's [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) terms. See the exact [LICENSE](source/LICENSE), [LICENSE-NOTES.md](source/LICENSE-NOTES.md), [repository README](source/README.md) and [readme.txt](source/readme.txt). These files and the two label NRRDs, four control masks and five reference tables under `source/` are byte-for-byte copies at the cited revision. The local short filenames and original paths are recorded in [sources.json](sources.json).

The [publisher's dataset declaration](https://github.com/VirtualFlyBrain/DrosAdultHalfBRAINdomains/blob/116a2eef9988d3925b0f7dae9bc507c1d272b5f6/.zenodo.json) explicitly names the tricolor template, the neuropil and fiber domains, the combined Amira fields and the reference tables. It designates an open dataset under `cc-by-4.0`. The [local metadata extract](evidence/dataset.json) omits the creator directory and keeps the description, terms and paper reference. The image archive contains a **historical wording conflict**. One sentence below the CC BY heading says Attribution-ShareAlike. The same file's final dated history explicitly changes BY-SA 4.0 to BY 4.0 in August 2026, and describes the still earlier GPL-3.0 notice. The current dataset declaration and current legal text both specify BY 4.0. The release decision relies on these explicit statements about image and label data. Nothing here changes the original grant or past permissions.

## Brainweave adaptations

Brainweave, 29 December 2026 UTC. The two `evidence/*.labels.xz` extracts contain the original headers and first label packets through the RLE terminators. The probability payloads were omitted. The excerpts use lossless XZ compression. The local lookup, numerical summaries, `preview.gz` and exported label pyramids are adaptations. The preview and coarser levels use block modes, with ties going to the smaller code. Physical calibration follows the Amira center coordinates and the paper's supplementary notes. Table associations in dispute are withheld. Display colors are stylized.

These adaptations are made available under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/) to preserve the more restrictive historical obligation. Retain the source credit, links, license information and change descriptions. Share further adaptations of these derivatives under the same or a compatible ShareAlike license. This statement covers the identified adaptations only. Other Brainweave holdings and third-party software retain their own terms.


Reader adaptation · Brainweave, 29 December 2026. The native data have been repacked losslessly as paired nine-section blocks. The overview, display palette and label navigation are adaptations under CC BY-SA 4.0. The original dataset retains its own CC BY 4.0 terms.

https://github.com/VirtualFlyBrain/DrosAdultHalfBRAINdomains/blob/116a2eef9988d3925b0f7dae9bc507c1d272b5f6/LICENSE-NOTES.md

# Licensing notes

This repository holds image data, not software. The `LICENSE` file at the root states
the terms.

## CC BY 4.0

The contents are released under the Creative Commons Attribution-ShareAlike 4.0
International licence, matching the terms Virtual Fly Brain publishes for the
corresponding dataset, BrainName neuropils and tracts on the Ito half-brain:
<https://virtualflybrain.org/reports/BrainName_Ito_half_brain>

## Attribution

The image data and label fields here supplement:

Ito K, Shinomiya K, Ito M, Armstrong JD, Boyan G, Hartenstein V, Harzsch S,
Heisenberg M, Homberg U, Jenett A, Keshishian H, Restifo LL, Rossler W, Simpson JH,
Strausfeld NJ, Strauss R, Vosshall LB; Insect Brain Name Working Group (2014).
A Systematic Nomenclature for the Insect Brain. *Neuron* 81(4):755-765.
<https://doi.org/10.1016/j.neuron.2013.12.017>

Attribution should be to that paper. The tricolor confocal series was acquired by the
authors of that study; `readme.txt` reproduces their original notes on acquisition and
on the limits of the presynaptic and postsynaptic labelling.

## History

Before August 2026 this repository carried a GPL-3.0 `LICENSE` file. GPL is a software
licence and was never an accurate description of the terms for image data. It has been
replaced rather than supplemented. Nothing in this change is intended to narrow any
permission previously granted; anyone relying on the earlier GPL grant for their own
prior use is unaffected.

In August 2026 the licence was changed again, from CC BY-SA 4.0 to **CC BY 4.0**, to match the licence named in Virtual Fly Brain's own publication (Court et al. 2023, *Front. Physiol.* 14:1076533) and to allow deposition in EMBL-EBI archives, which accept CC0 or CC BY 4.0 but not ShareAlike. This widens permissions; it does not narrow them.


https://github.com/VirtualFlyBrain/DrosAdultHalfBRAINdomains/blob/116a2eef9988d3925b0f7dae9bc507c1d272b5f6/LICENSE

Attribution 4.0 International

=======================================================================

Creative Commons Corporation ("Creative Commons") is not a law firm and
does not provide legal services or legal advice. Distribution of
Creative Commons public licenses does not create a lawyer-client or
other relationship. Creative Commons makes its licenses and related
information available on an "as-is" basis. Creative Commons gives no
warranties regarding its licenses, any material licensed under their
terms and conditions, or any related information. Creative Commons
disclaims all liability for damages resulting from their use to the
fullest extent possible.

Using Creative Commons Public Licenses

Creative Commons public licenses provide a standard set of terms and
conditions that creators and other rights holders may use to share
original works of authorship and other material subject to copyright
and certain other rights specified in the public license below. The
following considerations are for informational purposes only, are not
exhaustive, and do not form part of our licenses.

     Considerations for licensors: Our public licenses are
     intended for use by those authorized to give the public
     permission to use material in ways otherwise restricted by
     copyright and certain other rights. Our licenses are
     irrevocable. Licensors should read and understand the terms
     and conditions of the license they choose before applying it.
     Licensors should also secure all rights necessary before
     applying our licenses so that the public can reuse the
     material as expected. Licensors should clearly mark any
     material not subject to the license. This includes other CC-
     licensed material, or material used under an exception or
     limitation to copyright. More considerations for licensors:
     wiki.creativecommons.org/Considerations_for_licensors

     Considerations for the public: By using one of our public
     licenses, a licensor grants the public permission to use the
     licensed material under specified terms and conditions. If
     the licensor's permission is not necessary for any reason--for
     example, because of any applicable exception or limitation to
     copyright--then that use is not regulated by the license. Our
     licenses grant only permissions under copyright and certain
     other rights that a licensor has authority to grant. Use of
     the licensed material may still be restricted for other
     reasons, including because others have copyright or other
     rights in the material. A licensor may make special requests,
     such as asking that all changes be marked or described.
     Although not required by our licenses, you are encouraged to
     respect those requests where reasonable. More considerations
     for the public:
     wiki.creativecommons.org/Considerations_for_licensees

=======================================================================

Creative Commons Attribution 4.0 International Public License

By exercising the Licensed Rights (defined below), You accept and agree
to be bound by the terms and conditions of this Creative Commons
Attribution 4.0 International Public License ("Public License"). To the
extent this Public License may be interpreted as a contract, You are
granted the Licensed Rights in consideration of Your acceptance of
these terms and conditions, and the Licensor grants You such rights in
consideration of benefits the Licensor receives from making the
Licensed Material available under these terms and conditions.


Section 1 -- Definitions.

  a. Adapted Material means material subject to Copyright and Similar
     Rights that is derived from or based upon the Licensed Material
     and in which the Licensed Material is translated, altered,
     arranged, transformed, or otherwise modified in a manner requiring
     permission under the Copyright and Similar Rights held by the
     Licensor. For purposes of this Public License, where the Licensed
     Material is a musical work, performance, or sound recording,
     Adapted Material is always produced where the Licensed Material is
     synched in timed relation with a moving image.

  b. Adapter's License means the license You apply to Your Copyright
     and Similar Rights in Your contributions to Adapted Material in
     accordance with the terms and conditions of this Public License.

  c. Copyright and Similar Rights means copyright and/or similar rights
     closely related to copyright including, without limitation,
     performance, broadcast, sound recording, and Sui Generis Database
     Rights, without regard to how the rights are labeled or
     categorized. For purposes of this Public License, the rights
     specified in Section 2(b)(1)-(2) are not Copyright and Similar
     Rights.

  d. Effective Technological Measures means those measures that, in the
     absence of proper authority, may not be circumvented under laws
     fulfilling obligations under Article 11 of the WIPO Copyright
     Treaty adopted on December 20, 1996, and/or similar international
     agreements.

  e. Exceptions and Limitations means fair use, fair dealing, and/or
     any other exception or limitation to Copyright and Similar Rights
     that applies to Your use of the Licensed Material.

  f. Licensed Material means the artistic or literary work, database,
     or other material to which the Licensor applied this Public
     License.

  g. Licensed Rights means the rights granted to You subject to the
     terms and conditions of this Public License, which are limited to
     all Copyright and Similar Rights that apply to Your use of the
     Licensed Material and that the Licensor has authority to license.

  h. Licensor means the individual(s) or entity(ies) granting rights
     under this Public License.

  i. Share means to provide material to the public by any means or
     process that requires permission under the Licensed Rights, such
     as reproduction, public display, public performance, distribution,
     dissemination, communication, or importation, and to make material
     available to the public including in ways that members of the
     public may access the material from a place and at a time
     individually chosen by them.

  j. Sui Generis Database Rights means rights other than copyright
     resulting from Directive 96/9/EC of the European Parliament and of
     the Council of 11 March 1996 on the legal protection of databases,
     as amended and/or succeeded, as well as other essentially
     equivalent rights anywhere in the world.

  k. You means the individual or entity exercising the Licensed Rights
     under this Public License. Your has a corresponding meaning.


Section 2 -- Scope.

  a. License grant.

       1. Subject to the terms and conditions of this Public License,
          the Licensor hereby grants You a worldwide, royalty-free,
          non-sublicensable, non-exclusive, irrevocable license to
          exercise the Licensed Rights in the Licensed Material to:

            a. reproduce and Share the Licensed Material, in whole or
               in part; and

            b. produce, reproduce, and Share Adapted Material.

       2. Exceptions and Limitations. For the avoidance of doubt, where
          Exceptions and Limitations apply to Your use, this Public
          License does not apply, and You do not need to comply with
          its terms and conditions.

       3. Term. The term of this Public License is specified in Section
          6(a).

       4. Media and formats; technical modifications allowed. The
          Licensor authorizes You to exercise the Licensed Rights in
          all media and formats whether now known or hereafter created,
          and to make technical modifications necessary to do so. The
          Licensor waives and/or agrees not to assert any right or
          authority to forbid You from making technical modifications
          necessary to exercise the Licensed Rights, including
          technical modifications necessary to circumvent Effective
          Technological Measures. For purposes of this Public License,
          simply making modifications authorized by this Section 2(a)
          (4) never produces Adapted Material.

       5. Downstream recipients.

            a. Offer from the Licensor -- Licensed Material. Every
               recipient of the Licensed Material automatically
               receives an offer from the Licensor to exercise the
               Licensed Rights under the terms and conditions of this
               Public License.

            b. No downstream restrictions. You may not offer or impose
               any additional or different terms or conditions on, or
               apply any Effective Technological Measures to, the
               Licensed Material if doing so restricts exercise of the
               Licensed Rights by any recipient of the Licensed
               Material.

       6. No endorsement. Nothing in this Public License constitutes or
          may be construed as permission to assert or imply that You
          are, or that Your use of the Licensed Material is, connected
          with, or sponsored, endorsed, or granted official status by,
          the Licensor or others designated to receive attribution as
          provided in Section 3(a)(1)(A)(i).

  b. Other rights.

       1. Moral rights, such as the right of integrity, are not
          licensed under this Public License, nor are publicity,
          privacy, and/or other similar personality rights; however, to
          the extent possible, the Licensor waives and/or agrees not to
          assert any such rights held by the Licensor to the limited
          extent necessary to allow You to exercise the Licensed
          Rights, but not otherwise.

       2. Patent and trademark rights are not licensed under this
          Public License.

       3. To the extent possible, the Licensor waives any right to
          collect royalties from You for the exercise of the Licensed
          Rights, whether directly or through a collecting society
          under any voluntary or waivable statutory or compulsory
          licensing scheme. In all other cases the Licensor expressly
          reserves any right to collect such royalties.


Section 3 -- License Conditions.

Your exercise of the Licensed Rights is expressly made subject to the
following conditions.

  a. Attribution.

       1. If You Share the Licensed Material (including in modified
          form), You must:

            a. retain the following if it is supplied by the Licensor
               with the Licensed Material:

                 i. identification of the creator(s) of the Licensed
                    Material and any others designated to receive
                    attribution, in any reasonable manner requested by
                    the Licensor (including by pseudonym if
                    designated);

                ii. a copyright notice;

               iii. a notice that refers to this Public License;

                iv. a notice that refers to the disclaimer of
                    warranties;

                 v. a URI or hyperlink to the Licensed Material to the
                    extent reasonably practicable;

            b. indicate if You modified the Licensed Material and
               retain an indication of any previous modifications; and

            c. indicate the Licensed Material is licensed under this
               Public License, and include the text of, or the URI or
               hyperlink to, this Public License.

       2. You may satisfy the conditions in Section 3(a)(1) in any
          reasonable manner based on the medium, means, and context in
          which You Share the Licensed Material. For example, it may be
          reasonable to satisfy the conditions by providing a URI or
          hyperlink to a resource that includes the required
          information.

       3. If requested by the Licensor, You must remove any of the
          information required by Section 3(a)(1)(A) to the extent
          reasonably practicable.

       4. If You Share Adapted Material You produce, the Adapter's
          License You apply must not prevent recipients of the Adapted
          Material from complying with this Public License.


Section 4 -- Sui Generis Database Rights.

Where the Licensed Rights include Sui Generis Database Rights that
apply to Your use of the Licensed Material:

  a. for the avoidance of doubt, Section 2(a)(1) grants You the right
     to extract, reuse, reproduce, and Share all or a substantial
     portion of the contents of the database;

  b. if You include all or a substantial portion of the database
     contents in a database in which You have Sui Generis Database
     Rights, then the database in which You have Sui Generis Database
     Rights (but not its individual contents) is Adapted Material; and

  c. You must comply with the conditions in Section 3(a) if You Share
     all or a substantial portion of the contents of the database.

For the avoidance of doubt, this Section 4 supplements and does not
replace Your obligations under this Public License where the Licensed
Rights include other Copyright and Similar Rights.


Section 5 -- Disclaimer of Warranties and Limitation of Liability.

  a. UNLESS OTHERWISE SEPARATELY UNDERTAKEN BY THE LICENSOR, TO THE
     EXTENT POSSIBLE, THE LICENSOR OFFERS THE LICENSED MATERIAL AS-IS
     AND AS-AVAILABLE, AND MAKES NO REPRESENTATIONS OR WARRANTIES OF
     ANY KIND CONCERNING THE LICENSED MATERIAL, WHETHER EXPRESS,
     IMPLIED, STATUTORY, OR OTHER. THIS INCLUDES, WITHOUT LIMITATION,
     WARRANTIES OF TITLE, MERCHANTABILITY, FITNESS FOR A PARTICULAR
     PURPOSE, NON-INFRINGEMENT, ABSENCE OF LATENT OR OTHER DEFECTS,
     ACCURACY, OR THE PRESENCE OR ABSENCE OF ERRORS, WHETHER OR NOT
     KNOWN OR DISCOVERABLE. WHERE DISCLAIMERS OF WARRANTIES ARE NOT
     ALLOWED IN FULL OR IN PART, THIS DISCLAIMER MAY NOT APPLY TO YOU.

  b. TO THE EXTENT POSSIBLE, IN NO EVENT WILL THE LICENSOR BE LIABLE
     TO YOU ON ANY LEGAL THEORY (INCLUDING, WITHOUT LIMITATION,
     NEGLIGENCE) OR OTHERWISE FOR ANY DIRECT, SPECIAL, INDIRECT,
     INCIDENTAL, CONSEQUENTIAL, PUNITIVE, EXEMPLARY, OR OTHER LOSSES,
     COSTS, EXPENSES, OR DAMAGES ARISING OUT OF THIS PUBLIC LICENSE OR
     USE OF THE LICENSED MATERIAL, EVEN IF THE LICENSOR HAS BEEN
     ADVISED OF THE POSSIBILITY OF SUCH LOSSES, COSTS, EXPENSES, OR
     DAMAGES. WHERE A LIMITATION OF LIABILITY IS NOT ALLOWED IN FULL OR
     IN PART, THIS LIMITATION MAY NOT APPLY TO YOU.

  c. The disclaimer of warranties and limitation of liability provided
     above shall be interpreted in a manner that, to the extent
     possible, most closely approximates an absolute disclaimer and
     waiver of all liability.


Section 6 -- Term and Termination.

  a. This Public License applies for the term of the Copyright and
     Similar Rights licensed here. However, if You fail to comply with
     this Public License, then Your rights under this Public License
     terminate automatically.

  b. Where Your right to use the Licensed Material has terminated under
     Section 6(a), it reinstates:

       1. automatically as of the date the violation is cured, provided
          it is cured within 30 days of Your discovery of the
          violation; or

       2. upon express reinstatement by the Licensor.

     For the avoidance of doubt, this Section 6(b) does not affect any
     right the Licensor may have to seek remedies for Your violations
     of this Public License.

  c. For the avoidance of doubt, the Licensor may also offer the
     Licensed Material under separate terms or conditions or stop
     distributing the Licensed Material at any time; however, doing so
     will not terminate this Public License.

  d. Sections 1, 5, 6, 7, and 8 survive termination of this Public
     License.


Section 7 -- Other Terms and Conditions.

  a. The Licensor shall not be bound by any additional or different
     terms or conditions communicated by You unless expressly agreed.

  b. Any arrangements, understandings, or agreements regarding the
     Licensed Material not stated herein are separate from and
     independent of the terms and conditions of this Public License.


Section 8 -- Interpretation.

  a. For the avoidance of doubt, this Public License does not, and
     shall not be interpreted to, reduce, limit, restrict, or impose
     conditions on any use of the Licensed Material that could lawfully
     be made without permission under this Public License.

  b. To the extent possible, if any provision of this Public License is
     deemed unenforceable, it shall be automatically reformed to the
     minimum extent necessary to make it enforceable. If the provision
     cannot be reformed, it shall be severed from this Public License
     without affecting the enforceability of the remaining terms and
     conditions.

  c. No term or condition of this Public License will be waived and no
     failure to comply consented to unless expressly agreed to by the
     Licensor.

  d. Nothing in this Public License constitutes or may be interpreted
     as a limitation upon, or waiver of, any privileges and immunities
     that apply to the Licensor or You, including from the legal
     processes of any jurisdiction or authority.


=======================================================================

Creative Commons is not a party to its public licenses.
Notwithstanding, Creative Commons may elect to apply one of its public
licenses to material it publishes and in those instances will be
considered the “Licensor.” The text of the Creative Commons public
licenses is dedicated to the public domain under the CC0 Public Domain
Dedication. Except for the limited purpose of indicating that material
is shared under a Creative Commons public license or as otherwise
permitted by the Creative Commons policies published at
creativecommons.org/policies, Creative Commons does not authorize the
use of the trademark "Creative Commons" or any other trademark or logo
of Creative Commons without its prior written consent including,
without limitation, in connection with any unauthorized modifications
to any of its public licenses or any other arrangements,
understandings, or agreements concerning use of licensed material. For
the avoidance of doubt, this paragraph does not form part of the public
licenses.

Creative Commons may be contacted at creativecommons.org.



https://github.com/VirtualFlyBrain/DrosAdultHalfBRAINdomains/blob/116a2eef9988d3925b0f7dae9bc507c1d272b5f6/README.md

Drosophila Adult Half Brain
============================

[![DOI](https://zenodo.org/badge/20236476.svg)](https://zenodo.org/badge/latestdoi/20236476)

Domains from confocal serial section image data used for the study "A Systematic Nomenclature for the Insect Brain" Kei Ito, et al.

This has a tricolor brain template (half-brain) displaying presynaptic (n-syb-GFP, green ), postsynaptic (GABA receptor targeted Rdl-HA receptor, blue) and cytoplasmic counter stains (Cytoplasmic DsRed, red).

Original confocal serial section image data used for the study "A Systematic Nomenclature for the Insect Brain"

A Systematic Nomenclature for the Insect Brain
Kei Ito, Kazunori Shinomiya, Masayoshi Ito, J. Douglas Armstrong, George Boyan, Volker Hartenstein, Steffen Harzsch, Martin Heisenberg, Uwe Homberg, Arnim Jenett, Haig Keshishian, Linda L. Restifo, Wolfgang Rossler, Julie H. Simpson, Nicholas J. Strausfeld, Roland Strauss, and Leslie B. Vosshall; Insect Brain Name Working Group
Neuron 81, 755-765 (2014)
http://dx.doi.org/10.1016/j.neuron.2013.12.017

This archive supplements the above study by providing essential raw image data. It contains the following files:

1. tricoloranterior1024.tif_[red/green/blue].nrrd inside the template directory
> This was derived from the original tiff format (not available here): 
> InsectBrainNomenclature_tricolor_1024.zip (250 MB)
> 1024 x 1024 pixels x 135 sections (ZIP-compressed archive of a folder containing 135 images)
> 
> Original TIFF image files of the serial sections of a Drosophila melanogaster brain that is tricolor-labeled with the combination of the following reporters:
> - cytoplasmic DsRed (UAS-DsRed; Verkhusha et al., 2001; red channel), 
> - presynaptic GFP (synaptic-vesicles-targeted UAS-n-syb-GFP; Estes et al., 2000; green channel), 
> - postsynaptic Rdl-hemagglutinin (GABA-receptor-targeted UAS-Rdl-HA; Sanchez-Soriano et al., 2005; blue channel). 
> They are expressed with the pan-neuronal elav-GAL4 expression driver (C155; Lin and Goodman, 1994).
>
> The image was acquired using a confocal laser-scanning microscope LSM510 (Zeiss) with a 40x water-immersion C-Apochromat objective (n.a. = 1.2). Each section was recorded with the resolution of 1024 x 1024 pixels and 1.41-um optical z-slice steps. Consequently, the xyz voxel size of the image stack is 0.32 um by 0.32 um by 1.41 um. 
> 
> Note that, because of the excess amount of ectopic protein expression, the presynaptic and postsynaptic labeling (especially the latter) is not completely specific, visualizing not only synaptic sites but also cell bodies and large fiber bundles.


2. InsectBrainNomenclature_tricolor_512.zip (65 MB) - Lower resolution copy not used by VFB and hance not included
> 512 x 512 pixels x 135 sections (ZIP-compressed archive of a folder containing 135 images)
>
> Down-sampled version of the above files, which should be used together with the following .am files.
> The xyz voxel size of the image stack is 0.64 um by 0.64 um by 1.41 um. 

3. InsectBrainNomenclature_neuropil.am (3.9 MB) avaiable under the combinedIndexFiles directory.
> 512 x 512 pixels x 135 sections
> 
> Amira labelfield files of the synapse-rich neuropils defined in the Systematic Nomenclature. Voxel size as above.

4. InsectBrainNomenclature_fiber_bundle.am (1.7 MB)
> 512 x 512 pixels x 135 sections
> 
> Amira labelfield files of the landmark fiber bundles defined in the Systematic Nomenclature. Voxel size as above.
>  
> Note: One can open Amira labelfield files with ImageJ as well as Amira software (Mercury Inc.)

5. readme.txt
> original ref document included with files.

6. refData / [neuropil/tract]_domain_data.tsv give the index numbers against FlyBase references for numbered domain files and combined index files.

> Original Note: The files 2, 3 and 4 will be useful for spatially matching the defined volumes of synapse-rich neuropils and landmark fiber bundles with the images of other brain samples using three-dimensional registration software such as Computational Morphometry Toolkit (Jefferis et al., 2007) or Brain-Aligner (Peng et al., 2011). The green channel of the BrainName_tricolor_512 images (UAS-n-syb-GFP) resembles the labeling pattern of the anti-Bruchpilot nc82 antibody (Wagh et al., 2006) that is used widely for background labeling of brain samples. By comparing UAS-n-syb-GFP images and nc82 images, one can use the provided image files as a target template onto which your own image data would be morphed and registered, or alternatively, morph the provided image files to any target templates used for your own particular study. 

References

Estes, P.S., Ho, G.L., Narayanan, R., and Ramaswami, M. (2000). Synaptic localization and restricted diffusion of a Drosophila neuronal synaptobrevin-green fluorescent protein chimera in vivo. J. Neurogenet. 13, 233-255.

Jefferis GS, Potter CJ, Chan AM, Marin EC, Rohlfing T, Maurer CR Jr, Luo L. (2007). Comprehensive maps of Drosophila higher olfactory centers: spatially segregated fruit and pheromone representation. Cell. 128, 1187-203.

Lin, D.M., and Goodman, C.S. (1994). Ectopic and increased expression of Fasciclin II alters motoneuron growth cone guidance. Neuron 13, 507-523.

Peng, H., Chung, P., Long, F., Qu, L., Jenett, A., Seeds, A.M., Myers, E.W., and Simpson, J.H. (2011). BrainAligner: 3D registration atlases of Drosophila brains. Nat. Methods 8, 493-500.

Sanchez-Soriano, N., Bottenberg, W., Fiala, A., Haessler, U., Kerassoviti, A., Knust, E., L?hr, R., and Prokop, A. (2005). Are dendrites in Drosophila homologous to vertebrate dendrites? Dev. Biol. 288, 126-138.

Verkhusha, V.V., Otsuna, H., Awasaki, T., Oda, H., Tsukita, S., and Ito, K. (2001). An enhanced mutant of red fluorescent protein DsRed for double labeling and developmental timer of neural fiber bundle formation. J. Biol. Chem. 276, 29621-29624.

Wagh, D.A., Rasse, T.M., Asan, E., Hofbauer, A., Schwenkert, I., Durrbeck, H., Buchner, S., Dabauvalle, M.C., Schmidt, M., Qin, G., et al. (2006). Bruchpilot, a protein with homology to ELKS/CAST, is required for structural integrity and function of synaptic active zones in Drosophila. Neuron 49, 833-844.



https://github.com/VirtualFlyBrain/DrosAdultHalfBRAINdomains/blob/116a2eef9988d3925b0f7dae9bc507c1d272b5f6/readme.txt

Original confocal serial section image data used for the study "A Systematic Nomenclature for the Insect Brain"

A Systematic Nomenclature for the Insect Brain
Kei Ito, Kazunori Shinomiya, Masayoshi Ito, J. Douglas Armstrong, George Boyan, Volker Hartenstein, Steffen Harzsch, Martin Heisenberg, Uwe Homberg, Arnim Jenett, Haig Keshishian, Linda L. Restifo, Wolfgang Rossler, Julie H. Simpson, Nicholas J. Strausfeld, Roland Strauss, and Leslie B. Vosshall; Insect Brain Name Working Group
Neuron 81, 755-765 (2014)
http://dx.doi.org/10.1016/j.neuron.2013.12.017

This archive supplements the above study by providing essential raw image data. It contains the following five files:

1. InsectBrainNomenclature_tricolor_1024.zip (250 MB)
1024 x 1024 pixels x 135 sections (ZIP-compressed archive of a folder containing 135 images)

Original TIFF image files of the serial sections of a Drosophila melanogaster brain that is tricolor-labeled with the combination of the following reporters:
- cytoplasmic DsRed (UAS-DsRed; Verkhusha et al., 2001; red channel), 
- presynaptic GFP (synaptic-vesicles-targeted UAS-n-syb-GFP; Estes et al., 2000; green channel), 
- postsynaptic Rdl-hemagglutinin (GABA-receptor-targeted UAS-Rdl-HA; Sanchez-Soriano et al., 2005; blue channel). 
They are expressed with the pan-neuronal elav-GAL4 expression driver (C155; Lin and Goodman, 1994).

The image was acquired using a confocal laser-scanning microscope LSM510 (Zeiss) with a 40x water-immersion C-Apochromat objective (n.a. = 1.2). Each section was recorded with the resolution of 1024 x 1024 pixels and 1.41-um optical z-slice steps. Consequently, the xyz voxel size of the image stack is 0.32 um by 0.32 um by 1.41 um. 

Note that, because of the excess amount of ectopic protein expression, the presynaptic and postsynaptic labeling (especially the latter) is not completely specific, visualizing not only synaptic sites but also cell bodies and large fiber bundles.

2. InsectBrainNomenclature_tricolor_512.zip (65 MB) 
512 x 512 pixels x 135 sections (ZIP-compressed archive of a folder containing 135 images)

Down-sampled version of the above files, which should be used together with the following .am files.
The xyz voxel size of the image stack is 0.64 um by 0.64 um by 1.41 um. 

3. InsectBrainNomenclature_neuropil.am (3.9 MB)
512 x 512 pixels x 135 sections

Amira labelfield files of the synapse-rich neuropils defined in the Systematic Nomenclature. Voxel size as above.

4. InsectBrainNomenclature_fiber_bundle.am (1.7 MB)
512 x 512 pixels x 135 sections

Amira labelfield files of the landmark fiber bundles defined in the Systematic Nomenclature. Voxel size as above.

Note: One can open Amira labelfield files with ImageJ as well as Amira software (Mercury Inc.)

5. readme.txt
This document.

The files 2, 3 and 4 will be useful for spatially matching the defined volumes of synapse-rich neuropils and landmark fiber bundles with the images of other brain samples using three-dimensional registration software such as Computational Morphometry Toolkit (Jefferis et al., 2007) or Brain-Aligner (Peng et al., 2011). The green channel of the BrainName_tricolor_512 images (UAS-n-syb-GFP) resembles the labeling pattern of the anti-Bruchpilot nc82 antibody (Wagh et al., 2006) that is used widely for background labeling of brain samples. By comparing UAS-n-syb-GFP images and nc82 images, one can use the provided image files as a target template onto which your own image data would be morphed and registered, or alternatively, morph the provided image files to any target templates used for your own particular study. 

References

Estes, P.S., Ho, G.L., Narayanan, R., and Ramaswami, M. (2000). Synaptic localization and restricted diffusion of a Drosophila neuronal synaptobrevin-green fluorescent protein chimera in vivo. J. Neurogenet. 13, 233-255.

Jefferis GS, Potter CJ, Chan AM, Marin EC, Rohlfing T, Maurer CR Jr, Luo L. (2007). Comprehensive maps of Drosophila higher olfactory centers: spatially segregated fruit and pheromone representation. Cell. 128, 1187-203.

Lin, D.M., and Goodman, C.S. (1994). Ectopic and increased expression of Fasciclin II alters motoneuron growth cone guidance. Neuron 13, 507-523.

Peng, H., Chung, P., Long, F., Qu, L., Jenett, A., Seeds, A.M., Myers, E.W., and Simpson, J.H. (2011). BrainAligner: 3D registration atlases of Drosophila brains. Nat. Methods 8, 493-500.

Sanchez-Soriano, N., Bottenberg, W., Fiala, A., Haessler, U., Kerassoviti, A., Knust, E., L?hr, R., and Prokop, A. (2005). Are dendrites in Drosophila homologous to vertebrate dendrites? Dev. Biol. 288, 126-138.

Verkhusha, V.V., Otsuna, H., Awasaki, T., Oda, H., Tsukita, S., and Ito, K. (2001). An enhanced mutant of red fluorescent protein DsRed for double labeling and developmental timer of neural fiber bundle formation. J. Biol. Chem. 276, 29621-29624.

Wagh, D.A., Rasse, T.M., Asan, E., Hofbauer, A., Schwenkert, I., Durrbeck, H., Buchner, S., Dabauvalle, M.C., Schmidt, M., Qin, G., et al. (2006). Bruchpilot, a protein with homology to ELKS/CAST, is required for structural integrity and function of synaptic active zones in Drosophila. Neuron 49, 833-844.
```

## Wood2018 · Larval fly CNS

```text
# Wood2018 larval CNS · Attribution and changes

**Virtual Fly Brain Consortium.** *Drosophila third-instar larval CNS template and painted domains*. [Concept DOI 10.5281/zenodo.21922796](https://doi.org/10.5281/zenodo.21922796) · [VFB_00049000](https://virtualflybrain.org/reports/VFB_00049000) · [Version 1.0.3](https://github.com/VirtualFlyBrain/DrosLarvalDomains/releases/tag/v1.0.3) · [Reviewed revision](https://github.com/VirtualFlyBrain/DrosLarvalDomains/tree/8e6ee01e7ca4a71276db35b66d38a8a5d04f7391).

The consortium requests credit to the repository as a whole and citation of the archive. Its [dataset declaration](evidence/dataset.json) reports no separate publication describing this template. “Wood2018” is the publisher's reference name.

## Original source

The larval images and domain data are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain the original [LICENSE](source/LICENSE), [licensing notes](source/LICENSE-NOTES.md), [repository README](source/README.md) and [release statement](evidence/release.json). The licensing notes explicitly cover the painted masks and individual domains, index table and compartment analyses. The declaration names the third-instar CNS and its distribution. No Janelia JRC2018 data are included.

The notes preserve an older ShareAlike sentence below the BY heading. Their final dated paragraph explains the August 2026 move from CC BY-SA 4.0 to CC BY 4.0. [Release v1.0.3](https://github.com/VirtualFlyBrain/DrosLarvalDomains/releases/tag/v1.0.3) explicitly describes a license change only. Its terms agree with both the current legal text and the dataset declaration. The current revision changed only the README relative to that release. No original grant is modified here.

[Source manifest](sources.json) identifies every selected file, the original path, release comparison, digest, retrieval date and local encoding. The NRRD masks and corresponding OBJ meshes are byte-exact after removing the additional XZ wrapper. Tables and notes retain their original bytes. The metadata extracts preserve the grant, description and release wording, omitting account and creator directories.

## Brainweave adaptations

29 December 2026 UTC. Brainweave selected seven masks, extracted a lossless bounding box, packed one bit per field, compared material within the masks and computed file counts. The displayed palette and discrepancy highlights are stylized. No missing positions were filled and no common registration with another specimen was supplied.

The derived local crops, lookup summaries and larval comparison graphics are available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Retain the original credits, license notices and descriptions of changes. Apply the same or a compatible ShareAlike license to further adaptations of these derivatives. No endorsement is implied and no warranty is given.

The separate [KhanLab ZarrNii example](https://github.com/khanlab/zarrnii/tree/9b3c51e426245ba6e8204e4e01068686410fe0b8/tests/data) is referenced only for technical metadata checks. Its image rights remain unverified. This grant does not cover that image or any unrelated project holdings.


https://github.com/VirtualFlyBrain/DrosLarvalDomains/releases/tag/v1.0.3

Licence change only. No change to the data files.

The licence moves from CC BY-SA 4.0 to **CC BY 4.0**, matching the licence named in Virtual Fly Brain's own publication (Court et al. 2023, *Front. Physiol.* 14:1076533, https://doi.org/10.3389/fphys.2023.1076533) and allowing deposition in the EMBL-EBI archives, which accept CC0 or CC BY 4.0 but not ShareAlike.

This widens permissions; it does not narrow them. Third-party carve-outs in `LICENSE-NOTES.md` are unchanged — Janelia's JRC2018 material remains under its own CC BY-NC-SA 4.0 terms.

The concept DOI `10.5281/zenodo.21922796` resolves to this version.

# Licensing notes

This repository holds image data, not software, and until August 2026 it carried no
licence at all — which meant, strictly, that no reuse was permitted. The `LICENSE`
file at the root now states the terms.

## CC BY 4.0

The contents are released under the Creative Commons Attribution-ShareAlike 4.0
International licence, matching the terms Virtual Fly Brain publishes for its own
template and domain data.

This covers:

- `template/` — the L3 CNS neuroglian (BP-104) template, its brain and VNC
  sub-volumes, the LPS-oriented volume and the surface mesh
- `combinedIndexFiles/`, `individualDomainFiles/` — the painted domain index
  volumes and per-domain files
- `refData/` — `IndexKey.tsv` and the loader notebooks
- `CompartmentOverlap/` — the neuron-by-compartment overlap matrix

## Attribution

The template is served on Virtual Fly Brain as "L3 CNS template - Wood2018"
(`VFB_00049000`): <https://virtualflybrain.org/reports/VFB_00049000>

Until a citable publication exists, please cite this repository's archived release
DOI and credit the Virtual Fly Brain Consortium.

## Contributors

Domain painting, index definitions and the compartment-overlap analysis in this
repository are the work of several people; see the commit history. Anyone reusing
this material should credit the repository as a whole rather than any single author.

In August 2026 the licence was changed again, from CC BY-SA 4.0 to **CC BY 4.0**, to match the licence named in Virtual Fly Brain's own publication (Court et al. 2023, *Front. Physiol.* 14:1076533) and to allow deposition in EMBL-EBI archives, which accept CC0 or CC BY 4.0 but not ShareAlike. This widens permissions; it does not narrow them.


Attribution 4.0 International

=======================================================================

Creative Commons Corporation ("Creative Commons") is not a law firm and
does not provide legal services or legal advice. Distribution of
Creative Commons public licenses does not create a lawyer-client or
other relationship. Creative Commons makes its licenses and related
information available on an "as-is" basis. Creative Commons gives no
warranties regarding its licenses, any material licensed under their
terms and conditions, or any related information. Creative Commons
disclaims all liability for damages resulting from their use to the
fullest extent possible.

Using Creative Commons Public Licenses

Creative Commons public licenses provide a standard set of terms and
conditions that creators and other rights holders may use to share
original works of authorship and other material subject to copyright
and certain other rights specified in the public license below. The
following considerations are for informational purposes only, are not
exhaustive, and do not form part of our licenses.

     Considerations for licensors: Our public licenses are
     intended for use by those authorized to give the public
     permission to use material in ways otherwise restricted by
     copyright and certain other rights. Our licenses are
     irrevocable. Licensors should read and understand the terms
     and conditions of the license they choose before applying it.
     Licensors should also secure all rights necessary before
     applying our licenses so that the public can reuse the
     material as expected. Licensors should clearly mark any
     material not subject to the license. This includes other CC-
     licensed material, or material used under an exception or
     limitation to copyright. More considerations for licensors:
     wiki.creativecommons.org/Considerations_for_licensors

     Considerations for the public: By using one of our public
     licenses, a licensor grants the public permission to use the
     licensed material under specified terms and conditions. If
     the licensor's permission is not necessary for any reason--for
     example, because of any applicable exception or limitation to
     copyright--then that use is not regulated by the license. Our
     licenses grant only permissions under copyright and certain
     other rights that a licensor has authority to grant. Use of
     the licensed material may still be restricted for other
     reasons, including because others have copyright or other
     rights in the material. A licensor may make special requests,
     such as asking that all changes be marked or described.
     Although not required by our licenses, you are encouraged to
     respect those requests where reasonable. More considerations
     for the public:
     wiki.creativecommons.org/Considerations_for_licensees

=======================================================================

Creative Commons Attribution 4.0 International Public License

By exercising the Licensed Rights (defined below), You accept and agree
to be bound by the terms and conditions of this Creative Commons
Attribution 4.0 International Public License ("Public License"). To the
extent this Public License may be interpreted as a contract, You are
granted the Licensed Rights in consideration of Your acceptance of
these terms and conditions, and the Licensor grants You such rights in
consideration of benefits the Licensor receives from making the
Licensed Material available under these terms and conditions.


Section 1 -- Definitions.

  a. Adapted Material means material subject to Copyright and Similar
     Rights that is derived from or based upon the Licensed Material
     and in which the Licensed Material is translated, altered,
     arranged, transformed, or otherwise modified in a manner requiring
     permission under the Copyright and Similar Rights held by the
     Licensor. For purposes of this Public License, where the Licensed
     Material is a musical work, performance, or sound recording,
     Adapted Material is always produced where the Licensed Material is
     synched in timed relation with a moving image.

  b. Adapter's License means the license You apply to Your Copyright
     and Similar Rights in Your contributions to Adapted Material in
     accordance with the terms and conditions of this Public License.

  c. Copyright and Similar Rights means copyright and/or similar rights
     closely related to copyright including, without limitation,
     performance, broadcast, sound recording, and Sui Generis Database
     Rights, without regard to how the rights are labeled or
     categorized. For purposes of this Public License, the rights
     specified in Section 2(b)(1)-(2) are not Copyright and Similar
     Rights.

  d. Effective Technological Measures means those measures that, in the
     absence of proper authority, may not be circumvented under laws
     fulfilling obligations under Article 11 of the WIPO Copyright
     Treaty adopted on December 20, 1996, and/or similar international
     agreements.

  e. Exceptions and Limitations means fair use, fair dealing, and/or
     any other exception or limitation to Copyright and Similar Rights
     that applies to Your use of the Licensed Material.

  f. Licensed Material means the artistic or literary work, database,
     or other material to which the Licensor applied this Public
     License.

  g. Licensed Rights means the rights granted to You subject to the
     terms and conditions of this Public License, which are limited to
     all Copyright and Similar Rights that apply to Your use of the
     Licensed Material and that the Licensor has authority to license.

  h. Licensor means the individual(s) or entity(ies) granting rights
     under this Public License.

  i. Share means to provide material to the public by any means or
     process that requires permission under the Licensed Rights, such
     as reproduction, public display, public performance, distribution,
     dissemination, communication, or importation, and to make material
     available to the public including in ways that members of the
     public may access the material from a place and at a time
     individually chosen by them.

  j. Sui Generis Database Rights means rights other than copyright
     resulting from Directive 96/9/EC of the European Parliament and of
     the Council of 11 March 1996 on the legal protection of databases,
     as amended and/or succeeded, as well as other essentially
     equivalent rights anywhere in the world.

  k. You means the individual or entity exercising the Licensed Rights
     under this Public License. Your has a corresponding meaning.


Section 2 -- Scope.

  a. License grant.

       1. Subject to the terms and conditions of this Public License,
          the Licensor hereby grants You a worldwide, royalty-free,
          non-sublicensable, non-exclusive, irrevocable license to
          exercise the Licensed Rights in the Licensed Material to:

            a. reproduce and Share the Licensed Material, in whole or
               in part; and

            b. produce, reproduce, and Share Adapted Material.

       2. Exceptions and Limitations. For the avoidance of doubt, where
          Exceptions and Limitations apply to Your use, this Public
          License does not apply, and You do not need to comply with
          its terms and conditions.

       3. Term. The term of this Public License is specified in Section
          6(a).

       4. Media and formats; technical modifications allowed. The
          Licensor authorizes You to exercise the Licensed Rights in
          all media and formats whether now known or hereafter created,
          and to make technical modifications necessary to do so. The
          Licensor waives and/or agrees not to assert any right or
          authority to forbid You from making technical modifications
          necessary to exercise the Licensed Rights, including
          technical modifications necessary to circumvent Effective
          Technological Measures. For purposes of this Public License,
          simply making modifications authorized by this Section 2(a)
          (4) never produces Adapted Material.

       5. Downstream recipients.

            a. Offer from the Licensor -- Licensed Material. Every
               recipient of the Licensed Material automatically
               receives an offer from the Licensor to exercise the
               Licensed Rights under the terms and conditions of this
               Public License.

            b. No downstream restrictions. You may not offer or impose
               any additional or different terms or conditions on, or
               apply any Effective Technological Measures to, the
               Licensed Material if doing so restricts exercise of the
               Licensed Rights by any recipient of the Licensed
               Material.

       6. No endorsement. Nothing in this Public License constitutes or
          may be construed as permission to assert or imply that You
          are, or that Your use of the Licensed Material is, connected
          with, or sponsored, endorsed, or granted official status by,
          the Licensor or others designated to receive attribution as
          provided in Section 3(a)(1)(A)(i).

  b. Other rights.

       1. Moral rights, such as the right of integrity, are not
          licensed under this Public License, nor are publicity,
          privacy, and/or other similar personality rights; however, to
          the extent possible, the Licensor waives and/or agrees not to
          assert any such rights held by the Licensor to the limited
          extent necessary to allow You to exercise the Licensed
          Rights, but not otherwise.

       2. Patent and trademark rights are not licensed under this
          Public License.

       3. To the extent possible, the Licensor waives any right to
          collect royalties from You for the exercise of the Licensed
          Rights, whether directly or through a collecting society
          under any voluntary or waivable statutory or compulsory
          licensing scheme. In all other cases the Licensor expressly
          reserves any right to collect such royalties.


Section 3 -- License Conditions.

Your exercise of the Licensed Rights is expressly made subject to the
following conditions.

  a. Attribution.

       1. If You Share the Licensed Material (including in modified
          form), You must:

            a. retain the following if it is supplied by the Licensor
               with the Licensed Material:

                 i. identification of the creator(s) of the Licensed
                    Material and any others designated to receive
                    attribution, in any reasonable manner requested by
                    the Licensor (including by pseudonym if
                    designated);

                ii. a copyright notice;

               iii. a notice that refers to this Public License;

                iv. a notice that refers to the disclaimer of
                    warranties;

                 v. a URI or hyperlink to the Licensed Material to the
                    extent reasonably practicable;

            b. indicate if You modified the Licensed Material and
               retain an indication of any previous modifications; and

            c. indicate the Licensed Material is licensed under this
               Public License, and include the text of, or the URI or
               hyperlink to, this Public License.

       2. You may satisfy the conditions in Section 3(a)(1) in any
          reasonable manner based on the medium, means, and context in
          which You Share the Licensed Material. For example, it may be
          reasonable to satisfy the conditions by providing a URI or
          hyperlink to a resource that includes the required
          information.

       3. If requested by the Licensor, You must remove any of the
          information required by Section 3(a)(1)(A) to the extent
          reasonably practicable.

       4. If You Share Adapted Material You produce, the Adapter's
          License You apply must not prevent recipients of the Adapted
          Material from complying with this Public License.


Section 4 -- Sui Generis Database Rights.

Where the Licensed Rights include Sui Generis Database Rights that
apply to Your use of the Licensed Material:

  a. for the avoidance of doubt, Section 2(a)(1) grants You the right
     to extract, reuse, reproduce, and Share all or a substantial
     portion of the contents of the database;

  b. if You include all or a substantial portion of the database
     contents in a database in which You have Sui Generis Database
     Rights, then the database in which You have Sui Generis Database
     Rights (but not its individual contents) is Adapted Material; and

  c. You must comply with the conditions in Section 3(a) if You Share
     all or a substantial portion of the contents of the database.

For the avoidance of doubt, this Section 4 supplements and does not
replace Your obligations under this Public License where the Licensed
Rights include other Copyright and Similar Rights.


Section 5 -- Disclaimer of Warranties and Limitation of Liability.

  a. UNLESS OTHERWISE SEPARATELY UNDERTAKEN BY THE LICENSOR, TO THE
     EXTENT POSSIBLE, THE LICENSOR OFFERS THE LICENSED MATERIAL AS-IS
     AND AS-AVAILABLE, AND MAKES NO REPRESENTATIONS OR WARRANTIES OF
     ANY KIND CONCERNING THE LICENSED MATERIAL, WHETHER EXPRESS,
     IMPLIED, STATUTORY, OR OTHER. THIS INCLUDES, WITHOUT LIMITATION,
     WARRANTIES OF TITLE, MERCHANTABILITY, FITNESS FOR A PARTICULAR
     PURPOSE, NON-INFRINGEMENT, ABSENCE OF LATENT OR OTHER DEFECTS,
     ACCURACY, OR THE PRESENCE OR ABSENCE OF ERRORS, WHETHER OR NOT
     KNOWN OR DISCOVERABLE. WHERE DISCLAIMERS OF WARRANTIES ARE NOT
     ALLOWED IN FULL OR IN PART, THIS DISCLAIMER MAY NOT APPLY TO YOU.

  b. TO THE EXTENT POSSIBLE, IN NO EVENT WILL THE LICENSOR BE LIABLE
     TO YOU ON ANY LEGAL THEORY (INCLUDING, WITHOUT LIMITATION,
     NEGLIGENCE) OR OTHERWISE FOR ANY DIRECT, SPECIAL, INDIRECT,
     INCIDENTAL, CONSEQUENTIAL, PUNITIVE, EXEMPLARY, OR OTHER LOSSES,
     COSTS, EXPENSES, OR DAMAGES ARISING OUT OF THIS PUBLIC LICENSE OR
     USE OF THE LICENSED MATERIAL, EVEN IF THE LICENSOR HAS BEEN
     ADVISED OF THE POSSIBILITY OF SUCH LOSSES, COSTS, EXPENSES, OR
     DAMAGES. WHERE A LIMITATION OF LIABILITY IS NOT ALLOWED IN FULL OR
     IN PART, THIS LIMITATION MAY NOT APPLY TO YOU.

  c. The disclaimer of warranties and limitation of liability provided
     above shall be interpreted in a manner that, to the extent
     possible, most closely approximates an absolute disclaimer and
     waiver of all liability.


Section 6 -- Term and Termination.

  a. This Public License applies for the term of the Copyright and
     Similar Rights licensed here. However, if You fail to comply with
     this Public License, then Your rights under this Public License
     terminate automatically.

  b. Where Your right to use the Licensed Material has terminated under
     Section 6(a), it reinstates:

       1. automatically as of the date the violation is cured, provided
          it is cured within 30 days of Your discovery of the
          violation; or

       2. upon express reinstatement by the Licensor.

     For the avoidance of doubt, this Section 6(b) does not affect any
     right the Licensor may have to seek remedies for Your violations
     of this Public License.

  c. For the avoidance of doubt, the Licensor may also offer the
     Licensed Material under separate terms or conditions or stop
     distributing the Licensed Material at any time; however, doing so
     will not terminate this Public License.

  d. Sections 1, 5, 6, 7, and 8 survive termination of this Public
     License.


Section 7 -- Other Terms and Conditions.

  a. The Licensor shall not be bound by any additional or different
     terms or conditions communicated by You unless expressly agreed.

  b. Any arrangements, understandings, or agreements regarding the
     Licensed Material not stated herein are separate from and
     independent of the terms and conditions of this Public License.


Section 8 -- Interpretation.

  a. For the avoidance of doubt, this Public License does not, and
     shall not be interpreted to, reduce, limit, restrict, or impose
     conditions on any use of the Licensed Material that could lawfully
     be made without permission under this Public License.

  b. To the extent possible, if any provision of this Public License is
     deemed unenforceable, it shall be automatically reformed to the
     minimum extent necessary to make it enforceable. If the provision
     cannot be reformed, it shall be severed from this Public License
     without affecting the enforceability of the remaining terms and
     conditions.

  c. No term or condition of this Public License will be waived and no
     failure to comply consented to unless expressly agreed to by the
     Licensor.

  d. Nothing in this Public License constitutes or may be interpreted
     as a limitation upon, or waiver of, any privileges and immunities
     that apply to the Licensor or You, including from the legal
     processes of any jurisdiction or authority.


=======================================================================

Creative Commons is not a party to its public licenses.
Notwithstanding, Creative Commons may elect to apply one of its public
licenses to material it publishes and in those instances will be
considered the “Licensor.” The text of the Creative Commons public
licenses is dedicated to the public domain under the CC0 Public Domain
Dedication. Except for the limited purpose of indicating that material
is shared under a Creative Commons public license or as otherwise
permitted by the Creative Commons policies published at
creativecommons.org/policies, Creative Commons does not authorize the
use of the trademark "Creative Commons" or any other trademark or logo
of Creative Commons without its prior written consent including,
without limitation, in connection with any unauthorized modifications
to any of its public licenses or any other arrangements,
understandings, or agreements concerning use of licensed material. For
the avoidance of doubt, this paragraph does not form part of the public
licenses.

Creative Commons may be contacted at creativecommons.org.



# DrosLarvalDomains

[![DOI](https://zenodo.org/badge/25888333.svg)](https://zenodo.org/badge/latestdoi/25888333)

Here the domains for the Drosophila Larval Brain Template are stored along with the template itself and some meta data.
```

## NiiVue MNI152 · population MRI template

```text
# NiiVue MNI152 · T1 population MRI template

Source files were released by NiiVue in niivue-demo-images-lfs, revision 6ad85c2d3b408bb0c3ab23e052f52cb74d8f831b. NiiVue credits the ICBM 152 nonlinear atlases, 2009. The exact subtype is unspecified.

https://github.com/niivue/niivue-demo-images-lfs/tree/6ad85c2d3b408bb0c3ab23e052f52cb74d8f831b
https://github.com/niivue/niivue-demo-images-lfs/blob/6ad85c2d3b408bb0c3ab23e052f52cb74d8f831b/README.md#L51
https://github.com/yrmo/mni152/blob/199c03195a2473e38c14ec20e9586cbd389040dc/LICENSE#L26
https://nist.mni.mcgill.ca/icbm-152-nonlinear-atlases-2009/

Cite Fonov V et al. NeuroImage 54(1), 313–327 (2011), https://doi.org/10.1016/j.neuroimage.2010.07.033 and Fonov V et al. NeuroImage 47(Suppl. 1), S102 (2009), https://doi.org/10.1016/S1053-8119(09)70884-5.

Brainweave decoded four axial levels and two whole-volume levels from the original OME-Zarr data. The viewer carries their original binary64 intensities with X fastest, losslessly compressed for transfer. Colors, display windows and screen interpolation are display choices. The millimeter grid is derived by matching the supplied transforms and the complete finest axial image to the companion NIfTI sform. The Zarr headers omit the units. The alternate NIfTI qform gives a different origin. This is one local template frame. No registration to any other specimen, person or template is implied.

Retain the Collins and Rorden notices with copies. The texts are in mni/LICENSE-corroboration and mni/LICENSE-NiiVue beside the source files, and included in the viewer's notices.


mni152.nii
mni152.nii is a low-resolution derivative of the ICBM 152 nonlinear
atlases, 2009.
Source: https://nist.mni.mcgill.ca/icbm-152-nonlinear-atlases-2009/

Copyright (C) 1993–2004 Louis Collins, McConnell Brain Imaging Centre,
Montreal Neurological Institute, McGill University.
Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies.
The authors and McGill University make no representations about the
suitability of this software for any purpose. It is provided "as is"
without express or implied warranty. The authors are not responsible
for any data loss, equipment damage, property loss, or injury to
subjects or patients resulting from the use or misuse of this software
package.

When using a 2009 atlas, cite Fonov et al., NeuroImage 54(1), 313–327,
2011 (doi:10.1016/j.neuroimage.2010.07.033) and Fonov et al.,
NeuroImage 47(Suppl. 1), S102, 2009 (doi:10.1016/S1053-8119(09)70884-5).

mni152.nii is also the file redistributed by NiiVue demo images
(https://github.com/niivue/niivue-demo-images), under the BSD 2-Clause
License. The Collins notice above still applies to the image.

BSD 2-Clause License

Copyright (c) 2022, Chris Rorden
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## H01 · interneuron surfaces and preview

```text
# R75 · Credit, rights and changes

**H01 human temporal cortex.** Lichtman laboratory at Harvard University and the Connectomics team at Google. Shapson-Coe A, Januszewski M, Berger DR, et al. *A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution.* Science 384, eadk4858 (2024). [Paper](https://doi.org/10.1126/science.adk4858) · [H01 release](https://h01-release.storage.googleapis.com/landing.html) · [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

**Public derivative.** Amy Sterling, 2026. [Source revision bcd084a](https://github.com/Dr-Ayax-Cucatto/neurobiologia/tree/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36) · [Exporter](https://github.com/Dr-Ayax-Cucatto/neurobiologia/blob/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36/scripts/fetch_h01.py) · [Original notice](../neurite_source/raw/LICENSE.txt). The unsigned author revision credits AI assistance. Its software uses MIT. The file-specific notice for `data/` and `meshes/` directs users to the H01 terms. The original bucket was unavailable in earlier review. The retained [R57 data review](../neurite_source/NOTICE.md), [H01 release evidence](../../micro/sources.json) and [geometry evidence](../../tissue/sources.json) identify CC BY 4.0. The same H01 terms apply to the geometry and derived buffers here.

**Related source records.** BaxterAI, BAI LocalConnectome, supplied a published copy of the H01 soma table. Byeongsoo Kang’s H01 comparison provided an independent tabulation of labels and role counts. InquilineKea’s proofread source supplied the original role table used in the existing R42 local arrays. See [H01 notices and exact revisions](../h01/NOTICE.md) and the [proofread source notice](../../tissue/NOTICE.md). The auxiliary author totals are retained only to disclose disagreements. No third-party interpretation of physiology or connectivity is adopted.

**Changes.** The author exported H01 `gs://h01-release/data/20210601/proofread_104` LOD 3 positions from nanometers to micrometers and compressed the meshes using Draco at 14 position bits. Brainweave selected a separate set by source soma type, original layer label and proximity to existing somas. Raw files remain unchanged. Decoded binaries preserve the original coordinate origin, Float32 positions and original decoded order of retained triangles. Exactly collapsed triangles are omitted from drawing. The accompanying evidence preserves their zero-based ordinals. Indices use unsigned 32-bit words. Gzip changes transport only. Omitted positions, classification errors, true tissue boundaries and physiological interpretation are unknown.

Keep the source credit, terms link, original revision, recorded changes and limitations with redistributed geometry. Neither the H01 teams nor the derivative authors endorse this viewer.


Brainweave shortened the 15 additional modeled surfaces using connected vertex groups inside 3 µm cubes. Each endpoint is an original vertex. Most links join groups. They do not represent intercellular connections. Selecting a cell restores its supplied triangles. Three named inputs lie outside their mesh bounds. Original centers and duplicates are preserved.
```

## H01 · 104 proofread surfaces

```text
# R83 · Credit and reuse

**H01 human temporal cortex.** Lichtman laboratory at Harvard University and the Connectomics team at Google. Shapson-Coe A, Januszewski M, Berger DR, et al. *A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution.* Science 384, eadk4858 (2024). [Article](https://doi.org/10.1126/science.adk4858) · [H01 release](https://h01-release.storage.googleapis.com/landing.html) · [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

**Educational derivative by Amy Sterling, 2026.** [Pinned source revision](https://github.com/Dr-Ayax-Cucatto/neurobiologia/tree/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36) · [Methods](https://github.com/Dr-Ayax-Cucatto/neurobiologia/blob/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36/scripts/fetch_h01.py) · [Original notice retained verbatim](../neurite_source/raw/LICENSE.txt) · [Exact geometry URLs, Git blobs and checksums](attempts.json). Public history attributes this unsigned revision to Sterling and acknowledges AI assistance.

**Data-specific terms.** The derivative’s notice places `data/` and `meshes/` under H01 terms. MIT applies to the software. The earlier [R57 review](../neurite_source/NOTICE.md), [release records](../../micro/sources.json), [proofread geometry records](../../tissue/sources.json) and [source-specific H01 notices](../h01/NOTICE.md) support CC BY 4.0 for H01 data and derived display arrays. The original storage bucket was unavailable during the earlier review. This pass used the retained notices and derivative files. It did not check the live original bucket.

**Additional existing data sources.** The H01 soma table was published in BAI LocalConnectome by [BaxterAI](https://github.com/bairesearch/LocalConnectome/tree/994b386a0b12a95e1cd7dde20d29d2fadfcf8bda/datasetsH01). The [H01 comparison by Byeongsoo Kang](https://github.com/shoo99/which-h01/tree/600cf2303faa37dede356845d85d6c8290f754fb) includes soma labels and role counts. [InquilineKea](https://github.com/InquilineKea/spine-neck-tortuosity/tree/e861486f08baed8663dcb1c02dab3a841cc199c2) published the proofread role table underlying [R42](../column/h01/README.md). These records describe the same fragment. See [proofread notice](../../tissue/NOTICE.md).

**Changes.** The derivative exported LOD 3 H01 `gs://h01-release/data/20210601/proofread_104` surface positions in micrometers from nanometers and used Draco compression at 14 position bits. Brainweave retained 61 further original GLBs unchanged. We decoded Float32 positions, expanded indices to Uint32 and kept native coordinates and the decoded orientation and order of every drawable triangle. Exactly zero-area triangles were removed from display. Their decoded ordinals are recorded. Gzip compresses each display array independently. We also rechecked 43 previously retained originals and display archives in their existing locations. The [review](README.md) reports metadata discrepancies, open edges and unresolved annotation positions.

Retain this credit, terms link, exact input revision, changes and limitations with redistributed geometry. No endorsement by the original teams or derivative authors is implied.


The 7 µm display groups existing vertices on each of the 104 supplied surfaces. Modeled segments between groups do not establish neural connections. White matter retains its source tag. The original triangles appear when a cell is selected. The one-ended annotations are predicted. Sign, opposite targets and registration to MRI remain unknown.
```

## H01 · sampled surfaces and overview

```text
# R60 · Source credit and changes

**H01, human temporal cortex.** Lichtman laboratory at Harvard University and the Connectomics team at Google. Shapson-Coe A, Januszewski M, Berger DR, et al. *A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution.* Science 384, eadk4858 (2024). [DOI](https://doi.org/10.1126/science.adk4858) · [Original H01 release](https://h01-release.storage.googleapis.com/landing.html) · [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

**Derivative exporter.** Amy Sterling, 2026. [Public revision bcd084a](https://github.com/Dr-Ayax-Cucatto/neurobiologia/tree/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36) · [Export procedure](https://github.com/Dr-Ayax-Cucatto/neurobiologia/blob/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36/scripts/fetch_h01.py) · [Original notice](../neurite_source/raw/LICENSE.txt). The original commit is unsigned and credits AI assistance. This educational derivative explicitly places the geometry under the H01 terms and reserves its MIT license for the software. The [data-specific R57 record](../neurite_source/NOTICE.md) and [proofread geometry notice](../../tissue/sources.json) document CC BY 4.0. The earlier review could not access the original release bucket. No attempt to reach that route was made here.

**Identity and transformations.** The original June 2021 proofread mesh source is `gs://h01-release/data/20210601/proofread_104`. The upstream derivative exported XYZ nanometers as micrometers and applied Draco compression at 14 position bits. Brainweave selected 28 segment IDs for display, reused [one previously verified source](../neurite_source/manifest.json) and retained 27 additional GLBs unchanged. [Checksums and immutable URLs](access.jsonl) · [Commit tree entries](tree.json) · [Original manifest](../neurite_source/raw/cell-manifest.json). For the new display products, Brainweave decoded positions and indices, excluded exactly collapsed triangles from drawing, represented indices as unsigned 32-bit words and gzip-compressed one buffer per cell. No placement fitting, new anatomical labels or inferred links.

**Related anchors.** The position checks use the prior H01 extracts credited in [R42](../column/h01/README.md) and the [H01 notice](../h01/NOTICE.md), including InquilineKea’s proofread table, BaxterAI’s BAI LocalConnectome soma table and Byeongsoo Kang’s H01 comparison records. Each describes the same fragment. All named-role positions remain independent of the simplified surface geometry.

Retain the source attribution, license link, revision, changes and uncertainty on redistribution. No endorsement is implied.


Brainweave derives reduced geometry by merging source triangle neighbors in 6 µm cubes. Links can connect groups rather than adjacent original vertices. Isolated components are dots. The selected cell retains its supplied drawable triangles. No anatomical gaps were filled.
```

## MICrONS · mouse cell credit and scope

```text
# R63 · MICrONS credit and scope

**MICrONS Consortium.** *Functional connectomics spanning multiple areas of mouse visual cortex.* Nature 640, 435–447 (2025). [Publication](https://doi.org/10.1038/s41586-025-08790-w) · [Cortical mm³ project](https://www.microns-explorer.org/cortical-mm3). One segment from one mouse, local visual cortex only. The publication supplies context. The source of these exact bytes is the separate publication below.

**Amy Sterling, whatisabrain-data, 2026.** [Fixed revision](https://github.com/amyleesterling/whatisabrain-data/tree/241b5f7055601650f567c1f02142118394f02a6a) · [Data license](https://github.com/amyleesterling/whatisabrain-data/blob/241b5f7055601650f567c1f02142118394f02a6a/LICENSE.md) · [Pack description](https://github.com/amyleesterling/whatisabrain-data/blob/241b5f7055601650f567c1f02142118394f02a6a/README.md) · [Coordinates and provenance](https://github.com/amyleesterling/whatisabrain-data/blob/241b5f7055601650f567c1f02142118394f02a6a/mouse/data/microns/cube.json). Public data derivative from `minnie65_public` materialization 1300, 13 January 2025. The pack reports extraction on 7 September 2026. No viewer code or imagery has been reused.

**Reuse boundary.** Sterling's license covers the data and meshes, assigns the MICrONS pack to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and separately requires owner permission for any commercial use. CC BY 4.0 itself permits commercial use. The two statements leave commercial reuse unresolved here. This application uses the pack for attributed **noncommercial research and education**. Seek owner clarification before commercial reuse. The repository README names the MICrONS pack and its directory. The pack manifest identifies the exact mesh and site file. The separate [mouse notice](https://github.com/amyleesterling/whatisabrain-data/blob/241b5f7055601650f567c1f02142118394f02a6a/mouse/NOTICE.txt) omits this pack. The primary portal's terms could not be independently rechecked. Retain attribution, the terms link, these qualifications and modification history. No endorsement is implied.

**Changes and limits.** Sterling's pack centers the cube, flips Y, simplifies a level-2 surface to 20,000 triangles and quantizes predicted synapse centers to 1 µm. Brainweave selected one cell, root `864691135948123745`, converted its display vertices from millimeters to micrometers and widened triangle indices to 32 bits. All source rows and their incoming or outgoing flags remain in order. Repeated faces and coincident positions are retained. The pack supplies no linked activity, partner identifiers, row confidence or skeleton for this display. Coincidence cannot establish a connection or identify an autapse. No registration to another brain is supplied.
```

## Fly hemibrain · projection neuron partners

```text
# R70 · Attribution and reuse

**Published derivative.** [emmamtk, Punal2026-PNBoutons, Figure 3 hemibrain output](https://github.com/emmamtk/Punal2026-PNBoutons/tree/3f2ba647a99d81c7fe10a51f575042a8d41ed559), version `3f2ba647a99d81c7fe10a51f575042a8d41ed559`. The [publisher's description](raw/README.md) credits Scheffer et al. (2020) for the hemibrain and Thornton-Kolbe et al. (2025) for prior bouton clustering and collateral annotation. The data publication carries a repository-level [CC0 1.0 Universal dedication](raw/LICENSE) · [terms](https://creativecommons.org/publicdomain/zero/1.0/). The [original ZIP](https://github.com/emmamtk/Punal2026-PNBoutons/blob/3f2ba647a99d81c7fe10a51f575042a8d41ed559/hemibrain%20output.zip) and the local `raw/hemibrain-output.zip` have identical bytes.

**Upstream hemibrain.** Janelia FlyEM, Howard Hughes Medical Institute. Scheffer LK et al., *A connectome and analysis of the adult Drosophila central brain.* eLife 9:e57443 (2020). [Article](https://doi.org/10.7554/eLife.57443) · [publisher's XML](https://github.com/elifesciences/elife-article-xml/blob/0b31fe85fe6e211e9fb3348e0fdcc7ddc4a4c256/articles/elife-57443-v3.xml) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [FlyBrainLab data notice](https://github.com/FlyBrainLab/datasets/blob/c9b8e6530f32d19c351214f3ec12eb9ff24ef9cc/README.md#hemibrain) identifies CC BY 4.0 for the original data. [Galaxy's earlier record](../../galaxy/NOTICE.md) agrees for v1.2. The article's own license is a separate grant. Neither the original data portal nor the exact neuPrint version behind the added table was independently verified.

**Changes.** Brainweave selected all rows of `newbouton_synapses.csv` in the hemibrain output. It preserved published XYZ strings, relabeling and body IDs, represented binary partner entries sparsely, joined matching bouton and update records, computed directed totals and tested row identity. The unrelated FlyWire material was excluded. Carry the attribution, license links, source revision and change notice with derivatives. The deposit's CC0 dedication covers rights the publisher could waive. Retain upstream attribution and any other applicable third-party rights. No endorsement is implied.
```

## Allen mouse reference · BrainGlobe derivative and terminology

```text
# R62 · Adult mouse CCFv3 regional labels

**© Allen Institute for Brain Science.** The Allen CCFv3 data used here are distributed under the Creative Commons Attribution 4.0 International license. Preserve the attribution, original grant, license link and changes when sharing this derivative. The license includes its disclaimer of warranties and limitation of liability.

https://creativecommons.org/licenses/by/4.0/

Wang Q, Ding S-L, Li Y, Royall J, Feng D, Lesnar P, et al. The Allen Mouse Brain Common Coordinate Framework: A 3D Reference Atlas. Cell 181(4), 936–953.e20 (2020). https://doi.org/10.1016/j.cell.2020.04.007

**Source derivative.** Matias Andina, bregma·lambda, initial release 11 May 2026, commit ae61a9333245007642b4938e4344f946412b9d45. Its atlas directory credits the Allen CCFv3 obtained through BrainGlobe and expressly names the 100 µm annotation, images, boundaries, coordinates and labels under CC BY 4.0. The project's separate CC BY-NC-ND 4.0 software and interface are excluded. The publisher's [original grant](data/DATA-LICENSE) accompanies these data.

https://github.com/matiasandina/bregmalambda/tree/ae61a9333245007642b4938e4344f946412b9d45/atlas

Claudi F, Petrucco L, Tyson AL, Branco T, Margrie TW, Portugues R. BrainGlobe Atlas API: a common interface for neuroanatomical atlases. Journal of Open Source Software 5(54), 2668 (2020). https://doi.org/10.21105/joss.02668

**Terminology.** Allen Institute, 2017 and 2020 Allen adult mouse terminologies under CC BY 4.0, via Allen Neural Dynamics. The published data notices and source hashes are recorded independently of the software license.

https://github.com/AllenNeuralDynamics/aind-atlas-terminology/blob/3e12286ace0a08a0a8fd254c8352a307fdaba40f/README.md#L78

**Comparison fields.** Mouse-region display codes and counts use Brainweave's existing [Cell Locator 0.3.0-2022-07-25](https://github.com/BICCN/cell-locator/releases/tag/0.3.0-2022-07-25) derivatives, © 2018 Allen Institute. Retain the [BSD 3-Clause terms](../../digital/data/LICENSE-CellLocator.txt) alongside any copies.

**Changes.** Selected the complete released 100 µm categorical array, three center-index 50 µm grayscale PNGs, two DV boundary arrays, a structure list and two terminology tables. Original file contents remain unchanged. Brainweave decoded the PNG samples without rescaling, retained their published raster order, joined the 2017 hierarchy and computed cross-grid counts, exact comparisons and uncertainty flags. Display styles and selection markers are added locally. No publisher endorsement is implied. The files describe a population reference. Array addresses cannot establish anatomical side, individual anatomy or intervention coordinates.


Atlas-derived data files in this directory
==========================================

The slice PNG images, annotation_100um.u32.bin, structures.json,
brain_surface_dv_idx.json / .npy, brain_bottom_dv_idx.npy and
coords.json are derived from the Allen Mouse Brain Common Coordinate
Framework (CCFv3), retrieved via brainglobe-atlasapi.

The Allen CCFv3 is © Allen Institute for Brain Science and is
distributed under the Creative Commons Attribution 4.0 International
license (CC-BY 4.0):

    https://creativecommons.org/licenses/by/4.0/

This license is inherited by all files in this directory. CC-BY 4.0
permits use, redistribution and the creation of derivative works
(including for commercial purposes) provided that appropriate
attribution is given.

Required citation for any use of these files:

    Wang Q, Ding S-L, Li Y, Royall J, Feng D, Lesnar P, et al.
    The Allen Mouse Brain Common Coordinate Framework: A 3D
    Reference Atlas. Cell. 2020 May 14;181(4):936-953.e20.
    https://www.sciencedirect.com/science/article/pii/S0092867420304025

The files in this directory are licensed independently of the rest of
the bregma·lambda project. They are NOT covered by the CC-BY-NC-ND
license that applies to the project's code and UI; CC-BY 4.0 is more
permissive.


CellLocator
-----------

BSD 3-Clause License

Copyright (c) 2018, Allen Institute
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.


Slicer Custom App Template
--------------------------

Copyright (c) Kitware, Inc.

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0.txt

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.


3D Slicer
---------

Licensed under the 3D Slicer Contribution and Software License Agreement. The 3D Slicer license is a BSD style license, with extensions to cover contributions and other issues specific to 3D Slicer. You may obtain a copy of the License at

    https://www.slicer.org/LICENSE

The Software is provided "AS IS" and neither Brigham nor any contributor to the software (each a "Contributor") shall have any obligation to provide maintenance, support, updates, enhancements or modifications thereto. BRIGHAM AND ALL CONTRIBUTORS SPECIFICALLY DISCLAIM ALL EXPRESS AND IMPLIED WARRANTIES OF ANY KIND INCLUDING, BUT NOT LIMITED TO, ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT. IN NO EVENT SHALL BRIGHAM OR ANY CONTRIBUTOR BE LIABLE TO ANY PARTY FOR DIRECT, INDIRECT, SPECIAL, INCIDENTAL, EXEMPLARY OR CONSEQUENTIAL DAMAGES HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY ARISING IN ANY WAY RELATED TO THE SOFTWARE, EVEN IF BRIGHAM OR ANY CONTRIBUTOR HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. TO THE MAXIMUM EXTENT NOT PROHIBITED BY LAW OR REGULATION, YOU FURTHER ASSUME ALL LIABILITY FOR YOUR USE, REPRODUCTION, MAKING OF DERIVATIVE WORKS, DISPLAY, LICENSE OR DISTRIBUTION OF THE SOFTWARE AND AGREE TO INDEMNIFY AND HOLD HARMLESS BRIGHAM AND ALL CONTRIBUTORS FROM AND AGAINST ANY AND ALL CLAIMS, SUITS, ACTIONS, DEMANDS AND JUDGMENTS ARISING THEREFROM.
```

## H01 · mesh credit and limitations

```text
# R57 · Credit and reuse terms

**H01, human temporal cortex.** Lichtman laboratory at Harvard University and the Connectomics team at Google. Shapson-Coe A, Januszewski M, Berger DR, et al. *A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution.* Science 384, eadk4858 (2024). [Paper](https://doi.org/10.1126/science.adk4858) · [H01 release](https://h01-release.storage.googleapis.com/landing.html) · [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

**Public derivative by Amy Sterling, 2026.** [Source revision](https://github.com/Dr-Ayax-Cucatto/neurobiologia/tree/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36) · [Methods and limits](https://github.com/Dr-Ayax-Cucatto/neurobiologia/blob/bcd084a7815b729321a1b6a0d9e67ea1cbbf8f36/README.md) · [Original license notice, retained verbatim](raw/LICENSE.txt) · [Immutable paths and digests](pins.json). Public Git history attributes this original revision to Sterling. It is unsigned and credits AI assistance. This educational derivative describes the same H01 material. The educational project’s MIT grant covers its code. Its data notice specifically assigns `data/` and `meshes/` to the H01 terms. No upstream analysis code was copied into the viewer.

**Basis of reuse.** H01 geometry and the derived display buffers here use **CC BY 4.0**. The data attribution follows the file-specific notice above, the [existing H01 record](../h01/NOTICE.md), the [pinned H01 release notices](../../micro/sources.json) and the [proofread geometry notice](../../tissue/sources.json). The original bucket was inaccessible in the earlier audit and was not retried. These are upstream data notices, without independent review of a live primary license page. The exact terms link, original study and derivative credit must accompany reuse. Keep the changes and limitations with the data. No endorsement is implied.

**What changed.** The public derivative exported one release’s cell and layer meshes from XYZ nanometers into micrometers and compressed them with Draco. Brainweave retained the original bytes of one cell mesh, seven layer meshes, two mesh manifests, one 104-cell table and the notice. Brainweave decoded the positions and triangles, retained the original XYZ origin, omitted exactly collapsed triangles from the drawing buffers, represented indices as unsigned 32-bit integers and gzip-compressed each surface separately. No remeshing, inferred branches, reconstruction of missing faces or new anatomical labels. Individual source IDs, transforms and uncertainty remain in the [catalogue](manifest.json).

**Independent anchors.** R42 uses the H01 `proofread_104` table and mask from [InquilineKea](https://github.com/InquilineKea/spine-neck-tortuosity/tree/e861486f08baed8663dcb1c02dab3a841cc199c2). The soma comparison uses BAI LocalConnectome by [BaxterAI](https://github.com/bairesearch/LocalConnectome/tree/994b386a0b12a95e1cd7dde20d29d2fadfcf8bda/datasetsH01) and H01 tables in [Byeongsoo Kang’s release](https://github.com/shoo99/which-h01/tree/600cf2303faa37dede356845d85d6c8290f754fb). All describe the same H01 fragment. Existing [source-specific notices](../h01/NOTICE.md) apply.

Public Galvani and NeuroAR material was reviewed separately. No data from those reviews enter these surfaces or buffers. Public access to a file alone conveys no permission to use it.
```

## Gene Ontology · curated terms and historical annotations

```text
# Gene Ontology · Brainweave research copy

© Gene Ontology Consortium. [Gene Ontology](https://geneontology.org/) data from the consortium’s [28 December 2026 ontology release](https://github.com/geneontology/go-ontology/releases/tag/v2026-12-28) are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode). The license includes a disclaimer of warranties and limitation of liability in section 5. No endorsement is implied. Respect the original licenses on external ontologies, databases and mappings. Follow the [GO citation policy](https://geneontology.org/docs/go-citation-policy/).

The archive preserves every original downloadable asset at the selected tag and expands the two compressed GO Plus formats for convenience. Byte sizes and SHA-256 digests in `release.json` refer to the originals. The selection corresponds to the formats listed on the [download page](https://www.geneontology.org/docs/download-ontology/). The file catalog and released artifacts were fetched from GO’s official GitHub organization. The live production release behind the page’s PURLs could not be verified in this environment. Never substitute this research snapshot for a required production version without checking. A vocabulary spans organisms and is separate from gene annotations, recordings and anatomy.

Brainweave prepared the manifest, format audit, retrieval code, graph indexes and selected views. These are adaptations for research. The ontology itself contains curated definitions and relationships. It has no participant count and conveys no individual-level measurement. Clinical use and identification of individuals are outside this project.

## Cite GO

- Ashburner M et al. (2000). Gene ontology: tool for the unification of biology. *Nature Genetics* 25, 25–29. [doi.org/10.1038/75556](https://doi.org/10.1038/75556).
- The Gene Ontology Consortium (2026). The Gene Ontology knowledgebase in 2026. *Nucleic Acids Research*. [doi.org/10.1093/nar/gkaf1292](https://doi.org/10.1093/nar/gkaf1292).
- Include the tag, retrieval date, file name and digest of the file used. When using annotations, also credit the group and evidence reference on each row.

## Human annotation copy

Human GOA (GAF 2.1) was generated by GO Central on 22 May 2018. An [archived file in ELELAB/DDR-candidates](https://raw.githubusercontent.com/ELELAB/DDR-candidates/5e2425d025fd3574872a577beeb1f8b22dbc47dc/go/goa_human.gaf) preserves 86,092,407 bytes, SHA-256 `867a798a934a3b5225551772471f726161e962a3f78b060f68ff49c1bf681d99`. Credit GO Central, [UniProt-GOA](https://www.ebi.ac.uk/GOA/), the assigning group and references for each row. GO data are used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This is a historical filtered reference set. Brainweave grouped the records by accession, preserved qualifiers, dates and references, resolved alternate IDs against the 2026 release, and marked retired or ambiguous mappings. No missing annotation is evidence of a missing biological function. Separate external ontologies and products retain their own terms.
```

## NeuroAtlas · coverage review and source registry

```text
Research and noncommercial use. Source-specific terms, attribution, reference dates and checksums are available on the source cards.

NeuroAtlas · David T Phung · https://raw.githubusercontent.com/davidtphung/neuroatlas/a6382d05cd99e3a8db28149416557ba18d80e68e/data/atlas.json

Light sheet imaging of the human brain · Park et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000108/draft

BrainSpan · regional developmental gene expression · Allen Institute · GPL-2.0-only · https://github.com/AllenInstitute/brspdata/tree/1f0df525b6339f6c5cfb31ef123b5ea30cb8a91d

BA 44/45 · optical imaging and MRI · Mazzamuto et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000026/draft

Ex vivo human brainstem MRI · Calabrese et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000243/draft

Serial optical coherence tomography · Chollet et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000722/draft

MICrONS · visual responses · Bae et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000402/draft

Corrected c-Fos image stacks · Bakalar et al. · DANDI Archive · CC0-1.0 · https://dandiarchive.org/dandiset/001362/draft

Mouse V1 · activity and gene counts · Arkhipov et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/002015/draft

Early hippocampal activity · Dard, Picardo and Cossart · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000219/draft

Striatal activity during treatment · Paz et al. · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/001180/draft

Longitudinal motor cortex imaging · Chehade and Chu · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/002042/draft

Paired MRI across two ages · Lemmik et al. · OpenNeuro · CC0-1.0 · https://doi.org/10.18112/openneuro.ds006663.v1.0.3

Mouse Sleep Staging Validation · Rose et al. · OpenNeuro · CC0-1.0 · https://doi.org/10.18112/openneuro.ds006366.v1.0.1

Longitudinal whole-brain MRI · Tullo et al. · OpenNeuro · CC0-1.0 · https://doi.org/10.18112/openneuro.ds007671.v1.0.2

Two counts for one mouse fMRI series · Grudny et al. · OpenNeuro and Febo fMRI Lab · CC0-1.0 · https://doi.org/10.18112/openneuro.ds008951.v1.0.0

Adult human brain · single nuclei · Siletti et al. · Allen Brain Cell Atlas · CC-BY-NC-4.0 · https://alleninstitute.github.io/abc_atlas_access/descriptions/WHB-10Xv3.html

Adult mouse brain · single cells · Yao et al. · Allen Brain Cell Atlas · CC-BY-NC-4.0 · https://alleninstitute.github.io/abc_atlas_access/descriptions/WMB-10Xv3.html

Aging mouse brain · Jin et al. · Allen Brain Cell Atlas · CC-BY-NC-4.0 · https://alleninstitute.github.io/abc_atlas_access/descriptions/Zeng_Aging_Mouse_10Xv3.html

Developing mouse visual cortex · Developing Mouse team · Allen Brain Cell Atlas · CC-BY-NC-4.0 · https://alleninstitute.github.io/abc_atlas_access/descriptions/Dev-Mouse-Vis-Cortex-10X.html

MERFISH · mapped cell types · Zhang et al., Zhuang group · Allen Brain Cell Atlas · CC-BY-4.0 · https://alleninstitute.github.io/abc_atlas_access/descriptions/Zhuang-ABCA-1.html

MERFISH · 500-gene panel · Yao et al. · Allen Brain Cell Atlas · CC-BY-NC-4.0 · https://alleninstitute.github.io/abc_atlas_access/descriptions/MERFISH-C57BL6J-638850.html

Mouse thalamocortical X-ray volume · Prasad et al. (2020) · Quesada et al. (2022) · MTNeuro · CC-BY-4.0 (original X-ray images). MIT (software). · https://bossdb.org/project/prasad2020

HiP-CT and paired MRI · Chourrout et al. · UCL MXI-Bio · S-BIAD1939 · CC-BY-4.0 (supplementary work) · https://www.ebi.ac.uk/biostudies/bioimages/studies/S-BIAD1939

Isocortical layer labels · Allen Institute · BICCN Cell Locator · Brainweave reference · BSD-3-Clause (Cell Locator) · https://github.com/BICCN/cell-locator/releases/tag/0.3.0-2022-07-25

Postmortem diffusion tractography · Trinkle et al. · braingraphgeo · MIT (software and documentation). Input data terms separate. · https://github.com/scott-trinkle/braingraphgeo/blob/990c4956acf8fe56f9bdb8871c265c4ea28da9a9/README.md

Visual field mapping · Ephys · Allen Institute OpenScope · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/001568/draft

Visual field mapping · Ophys · Amaya et al. · Allen Institute OpenScope · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/001709/draft

Mouse μ-opioid receptor · PDB 4DKL · Manglik et al. · wwPDB · copy in gpcr-pdb-classifier · CC0-1.0 (PDB archive data) · https://www.rcsb.org/structure/4DKL

Mouse μ-opioid receptor · PDB 6DDE · Koehl et al. · wwPDB · copy in gpcr-pdb-classifier · CC0-1.0 (PDB archive data) · https://www.rcsb.org/structure/6DDE

Mouse μ-opioid receptor · AlphaFold · © DeepMind Technologies Limited, 2021 · Jumper et al. · G-LEAP sample · CC-BY-4.0 (AlphaFold data) · https://alphafold.ebi.ac.uk/entry/P42866

Whole-cell Patch-seq · Allen Institute · DANDI Archive · CC-BY-4.0 · https://dandiarchive.org/dandiset/000023/draft

Visible Human Project · Visible Human Project · via NeuroAtlas · No license required since 2019. NLM describes the images as a public-domain library · https://www.nlm.nih.gov/research/visible/visible_human.html

PhysioNet CT-ICH · PhysioNet CT-ICH · via NeuroAtlas · CC-BY-4.0 · https://physionet.org/content/ct-ich/

1000 Functional Connectomes and INDI · 1000 Functional Connectomes and INDI · via NeuroAtlas · No named license. INDI data access policy: unrestricted use for non-commercial purposes after registration · https://fcon_1000.projects.nitrc.org/

Human Protein Atlas · Human Protein Atlas · via NeuroAtlas · CC-BY-4.0 · https://www.proteinatlas.org/about/licence

BrainSpan · BrainSpan · via NeuroAtlas · Allen Institute Terms of Use · https://www.brainspan.org/

Sleep-EDF Expanded · Sleep-EDF Expanded · via NeuroAtlas · ODC-By-1.0 · https://physionet.org/content/sleep-edfx/

Human tracer projection question · PMC4246325 · citation from the supplied review · Article rights unverified · https://pmc.ncbi.nlm.nih.gov/articles/PMC4246325/

Cortical organoid networks · Osaki et al. · No reuse permission established. Citation only. · https://github.com/TatsuyaOsaki/network-analysis-organoid-imaging/blob/67ec054d6a0552e28a74e9c3323590a91b5515ec/README.md

Human forebrain organoid · Feng et al. (2026) · No reuse permission established. Citation only. · https://github.com/FengYilinElaine/2-3D-AD-oranoids/blob/1541cda6618ef2b7693eb9185c0780ae87cbfae7/README.md

Cortical fluorescence dissertation · Aston University MSc project · No reuse permission established. Citation only. · https://github.com/rithik13CS/Neuronal-spike-detection-calcium-imaging/blob/5f5307da86b580e025940e3f650cae0a3da28d40/README.md

Hippocampal slices · DANDI Archive · 001132 · CC-BY-4.0 · https://dandiarchive.org/dandiset/001132/draft

Fluorescence in kidney cells · DANDI Archive · 000537 · CC0-1.0 · https://dandiarchive.org/dandiset/000537/draft

Purkinje dendrite comparison · DANDI Archive · 000558 · CC-BY-4.0 · https://dandiarchive.org/dandiset/000558/draft

Organoids and neonatal slices · DANDI Archive · 001603 · CC-BY-4.0 · https://dandiarchive.org/dandiset/001603/draft

Mixed primate microscopy · DANDI Archive · 000674 · CC-BY-4.0 · https://dandiarchive.org/dandiset/000674/draft

Unpopulated MRI draft · DANDI Archive · 000255 · No license identified · https://dandiarchive.org/dandiset/000255/draft

Conflicting light-sheet access · DANDI Archive · 001707 · CC-BY-4.0 · https://dandiarchive.org/dandiset/001707/draft

Unpopulated sleep draft · DANDI Archive · 002182 · CC-BY-4.0 · https://dandiarchive.org/dandiset/002182/draft

Paired spine and electrical signals · DANDI Archive · 000223 · CC-BY-4.0 · https://dandiarchive.org/dandiset/000223/draft

Optical signals and electrodes · DANDI Archive · 001874 · CC-BY-4.0 · https://dandiarchive.org/dandiset/001874/draft

Intrinsic optical signals and GCaMP · DANDI Archive · 001210 · CC-BY-4.0 · https://dandiarchive.org/dandiset/001210/draft

Nissl reference and atlas extension · Blue Brain Project · Allen reference · Apache-2.0 (project). Allen source rights require review. · https://zenodo.org/records/13640418

Mouse retinotopy · Zhuang et al. · Allen Institute · GPL-3.0 (software). Map rights require review. · https://github.com/AllenInstitute/retinotopic_mapping/blob/45deb7be0331699a6884ba7337a479c9b1fe806a/README.md

Xenium point table specification · Open Problems · spatial segmentation · Dataset terms unverified. Citation only. · https://github.com/openproblems-bio/task_spatial_segmentation/blob/bdf3d5d917d12ccefda43b25cb64bb4082424900/README.md
```

## AxonDeepSeg · rat spinal cord · one SEM field

```text
# Rat spinal cord · AxonDeepSeg scanning electron microscopy

Aldo Zaimi, Pierre-Louis Antonsanti, Marie-Hélène Bourget, Tanguy Duval, Alexandru Foias, Victor Herman, Nafisa Husein, Harris Nami, Christian S. Perone, Ariane Saliani, Maxime Wabartha, Armand Collin and Julien Cohen-Adad. **data_axondeepseg_sem**. https://doi.org/10.5281/zenodo.5498378

Source specimen sub-rat1, sample-data1. Revision a4d02a1adec4bde04267baab3770e18f441afd73. One ex vivo rat spinal cord field. The dataset includes acquisitions made from 2015 to 2017.

- https://github.com/axondeepseg/data_axondeepseg_sem/tree/a4d02a1adec4bde04267baab3770e18f441afd73
- https://github.com/axondeepseg/data_axondeepseg_sem/blob/a4d02a1adec4bde04267baab3770e18f441afd73/sub-rat1/micr/sub-rat1_sample-data1_SEM.png
- https://github.com/axondeepseg/data_axondeepseg_sem/blob/a4d02a1adec4bde04267baab3770e18f441afd73/dataset_description.json

The BIDS dataset description explicitly specifies the MIT License. Brainweave retained the original grayscale values in a centered 1,024 × 924 pixel subarray and compressed those bytes for viewing. It added local pixel and distance readouts. No registration to other specimens is implied.

## Original license

MIT License

Copyright (c) 2020 ivadomed

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Joint grid · histology and MRI parcellation

```text
# R26 · Attribution and source boundaries

Brainweave, NLT143 RESEARCH · 29 December 2026 UTC · Human reference anatomy

## Coordinates

Taha A et al. [Magnetic resonance imaging datasets with anatomical fiducials for quality control and registration](https://doi.org/10.5281/zenodo.7641532), AFIDs data release, [revision 998c8df](https://github.com/afids/afids-data/tree/998c8df9405bbafef699ad9fd0ea8404ce5120f4). The [license statement](../../landmarks/inputs/afids-LICENSE.md) grants [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for `*.fcsv` annotations. Accompanying images have separate terms. No images or participant tables were retrieved from this release.

The [existing input records](../../landmarks/sources.json) cover the two primary consensus files and four rater files, retrieved 28 December 2026. The seven [additional consensus files](inputs/) are unchanged copies from the linked submodule revisions recorded in [capture.json](capture.json). Their dates, raw URLs, sizes, Git blob IDs and SHA-256 values appear there. New work includes matching numeric labels, comparing physical positions, checking repeated entries, a group-held-out motion test and the source-order diagnostic. No source coordinate was overwritten.

The [Slicer Markups convention](https://github.com/Slicer/Slicer/blob/v5.6.2/Docs/developer_guide/modules/markups.md) assigns RAS to coordinate system 0. Distance units follow the [AFIDs conversion notebook](https://github.com/afids/afids-data/blob/998c8df9405bbafef699ad9fd0ea8404ce5120f4/notebooks/AFIDs_DATA_fcsv_to_json.ipynb) as previously documented by the [project](../../landmarks/README.md). The FCSV headers alone lack a length unit. We read the numerical landmark label, description and XYZ fields. Versions 4.6, 4.9 and 4.10 in these files have the same relevant columns.

## Grids and local evidence

- K. Amunts et al., [BigBrain, an ultrahigh-resolution 3D human brain model](https://doi.org/10.1126/science.1235381), Science 2013. Y. Xiao, J. C. Lau, T. Anderson, J. DeKraker, D. L. Collins, T. Peters and A. R. Khan, [Bridging micro and macro](https://doi.org/10.1101/561118), BigBrain co-registration with MNI PD25 and ICBM152. Copyright © 2016–2018 Yiming Xiao, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University. [Co-registration notice](../../digital/data/LICENSE-BigBrainSym.txt). CC BY 4.0 applies to the co-registration product. The original BigBrain remains under CC BY-NC-SA 4.0. This audit checked the project's existing 1 mm display derivative of [tpl-BigBrainSym revision 0460116](https://github.com/ataha24/tpl-BigBrainSym/tree/046011644b7ffe3f26bc385774b26bf5df5f0681). No BigBrain 2015 folder or alternate source for its release files was accessed.
- [Cell Locator 0.3.0-2022-07-25](https://github.com/BICCN/cell-locator/releases/tag/0.3.0-2022-07-25), copyright © 2018 Allen Institute, [BSD-3-Clause](../../digital/data/LICENSE-CellLocator.txt). Human MRI template by [Fonov et al.](https://doi.org/10.1016/j.neuroimage.2010.07.033). Copyright © 1993–2004 Louis Collins, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University. Retain the [McGill notice](../../digital/data/LICENSE-MNI.txt). These checks use the existing annotation derivative. The [atlas archive](../../digital/data/atlas.json) records the original release and member hashes, acquisition date of 28 December 2026 and display processing for both grids.
- Lichtman laboratory at Harvard University and Connectomics at Google. Shapson-Coe A et al., [A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution](https://doi.org/10.1126/science.adk4858), Science 2024. [Existing H01 notices](../h01/NOTICE.md) and [source record](../h01/pins.json), CC BY 4.0 under the recorded upstream notices. We inspected existing project metadata for the [proofread](../../tissue/sources.json) and [C3](../../micro/sources.json) frames only. The earlier access blocks remain recorded. No H01 point or subject-level record was transferred.

## Supplemental documentation

The [capture log](capture.json) records **64 sequential public GitHub GETs**, all HTTP 200, totaling **1,030,157 response body bytes** on 29 December 2026 UTC. The source audit inspected pinned metadata and code as text. No retrieved code was executed. No transformation service or model parameters were requested.

| Resource | Coverage and terms |
| --- | --- |
| [TemplateFlow 2009bSym](https://github.com/templateflow/tpl-MNI152NLin2009bSym/tree/b69706ba343796b70330a8e9ae9e2ca5708cf018) and [2009cAsym](https://github.com/templateflow/tpl-MNI152NLin2009cAsym/tree/ac5a17e6368325551b30894d33558c7330858505) | TemplateFlow contributors and McGill, LicenseRef-HPND-MNI. TemplateFlow 2.0.0 describes the same 2009bSym grid as the older AFIDs template metadata. |
| [TemplateFlow 6Asym](https://github.com/templateflow/tpl-MNI152NLin6Asym/tree/318c81a96ed68654e4f07f369866060b538daedd) | FMRIB, University of Oxford, LicenseRef-FMRIB-FSL, noncommercial terms. The image and transform assets have no reuse authorization inferred here. |
| [siibra-python](https://github.com/FZJ-INM1-BDA/siibra-python/tree/6d4eb4c622d4ee3488bded767cffd17549de1e87) | Forschungszentrum Jülich, INM-1, Apache-2.0 client. [Point transfer](https://github.com/FZJ-INM1-BDA/siibra-python/blob/6d4eb4c622d4ee3488bded767cffd17549de1e87/siibra/locations/point.py#L124-L154) delegates to the service. Its interface supplies no independent error calibration. |
| [siibra configurations](https://github.com/FZJ-INM1-BDA/siibra-configurations/tree/4372f5e92eae246d6c547549362a09adb72f148d) | Forschungszentrum Jülich, INM-1. Public path index and README metadata only. No root license established. No configuration content, images or atlas assets reproduced. |
| [HBP spatial backend](https://github.com/HumanBrainProject/hbp-spatial-backend/tree/0acac3bc230fb8a65e6cf1a3f9196648606da65f) | CEA and contributors, Apache-2.0 code. [Graph selection](https://github.com/HumanBrainProject/hbp-spatial-backend/blob/0acac3bc230fb8a65e6cf1a3f9196648606da65f/hbp_spatial_backend/__init__.py#L131-L134) and [point chain](https://github.com/HumanBrainProject/hbp-spatial-backend/blob/0acac3bc230fb8a65e6cf1a3f9196648606da65f/hbp_spatial_backend/apply_transform.py#L30-L58) require an external graph and its referenced files. |

Consider separate terms for each image, atlas, field and deployed service before any further use. Nothing here transfers a software license to its source data. No endorsement is implied.

## Numerical references

- Kabsch W. [A discussion of the solution for the best rotation to relate two sets of vectors](https://doi.org/10.1107/S0567739478001680), Acta Crystallographica A 34, 1978.
- Horn B. K. P. [Closed-form solution of absolute orientation using unit quaternions](https://doi.org/10.1364/JOSAA.4.000629), Journal of the Optical Society of America A 4, 1987. The audit fixes scale at one.
```

## Group binding references · Hansen et al.

```text
# Human group binding references · R21 and R23

Hansen et al. · Mapping neurotransmitter systems to the structural and functional organization of the human neocortex · Nature Neuroscience (2022). https://doi.org/10.1038/s41593-022-01186-3
https://github.com/netneurolab/hansen_receptors/tree/f8b41da92a733f99368c1f39d4959731aa1316c1
https://github.com/netneurolab/hansen_receptors/blob/f8b41da92a733f99368c1f39d4959731aa1316c1/manuscript/Table_S3.xlsx
Data and our derivatives under CC BY-NC-SA 4.0 · https://creativecommons.org/licenses/by-nc-sa/4.0/
Noncommercial use. Retain attribution and share adaptations on the same terms. No endorsement or warranties.
Changes by NLT143 Research in 2026 include quantized slices, stylized colors, within-map ranks, a matrix arithmetic check and an alternative weight calculation. No individual scans are provided.
Schaefer et al. (2018), Cerebral Cortex 28, 3095–3114. The center list and source matrix share row numbers. Physical registration is unknown.

Study credits follow Hansen et al., Table 1, numbered references and supplementary Table S3. For PET or SPECT reuse cite both the original studies and Hansen et al. S3 source keys retain year differences. Study n values are independent labels. Some participants may overlap.

- PET 5HT1a [11C]CUMI-101 · Beliveau et al. 2017 · ref. 9 · n 8 · S3 2 beliveau2017jneurosci
- PET 5HT1a [carbonyl-11C]WAY-100635 · Savli et al. 2012 · ref. 69 · n 35 · filename 36 · conflict · S3 3 savli2012neuroimage
- PET 5HT1b [11C]AZ10419369 · Beliveau et al. 2017 · ref. 9 · n 36 · S3 4 beliveau2017jneurosci
- PET 5HT1b [11C]P943 · Gallezot et al. 2010 · ref. 70–76 · n 65 · S3 5 gallezot2010jcerebbloodflowmetab
- PET 5HT1b [11C]P943 · Savli et al. 2012 · ref. 69 · n 23 · filename 22 · conflict · S3 6 savli2012neuroimage
- PET 5HT2a [18F]ALTANSERIN · Savli et al. 2012 · ref. 69 · n 19 · S3 7 savli2012neuroimage
- PET 5HT2a [11C]CIMBI-36 · Beliveau et al. 2017 · ref. 9 · n 29 · S3 8 beliveau2017jneurosci
- PET 5HT4 [11C]SB207145 · Beliveau et al. 2017 · ref. 9 · n 59 · S3 10 beliveau2017jneurosci
- PET 5HT6 [11C]GSK215083 · Radhakrishnan et al. 2018 · ref. 77–78 · n 30 · S3 11 radhakrishnan2018jnuclmed
- PET 5HTT [11C]DASB · Savli et al. 2012 · ref. 69 · n 18 · filename 30 · conflict · S3 12 savli2012neuroimage
- PET 5HTT [11C]DASB · Beliveau et al. 2017 · ref. 9 · n 100 · S3 13 beliveau2017jneurosci
- PET a4b2 [18F]FLUBATINE · Hillmer et al. 2016 · ref. 79–80 · n 30 · S3 14 hillmer2016neuroimage
- PET CB1 [18F]FMPEP-D2 · Laurikainen et al. 2019 · ref. 97 · n 22 · S3 15 laurikainen2019neuroimage
- PET CB1 [11C]OMAR · Normandin et al. 2015 · ref. 89–92 · n 77 · S3 16 normandin2015jcerebbloodflowmetab
- PET D1 [11C]SCH23390 · Kaller et al. 2017 · ref. 58 · n 13 · S3 17 kaller2017eurjnuclmedmolimaging
- PET D2 [18F]FALLYPRIDE · Jaworska et al. 2020 · ref. 98 · n 49 · S3 18 jaworska2020neuropsychopharmacology
- PET D2 [11C]FLB457 · Smith et al. 2019 · ref. 59–60 · n 37 · S3 19 smith2017jcerebbloodflowmetab
- PET D2 [11C]FLB457 · Sandiego et al. 2015 · ref. 59–63 · n 55 · S3 20 sandiego2015jcerebbloodflowmetab
- PET D2 [11C]RACLOPRIDE · Alakurtti et al. 2015 · ref. 99 · n 7 · S3 21 alakurtti2015jcerebbloodflowmetab
- SPECT DAT [123I]FP-CIT · Dukart et al. 2018 · PPMI · ref. 64 · n 174 · S3 23 dukart2018scirep
- PET GABAa [11C]FLUMAZENIL · Dukart et al. 2018 · Myers et al. 2012 · ref. 64 · n 6 · S3 24 dukart2018scirep
- PET GABAabz [11C]FLUMAZENIL · Nørgaard et al. 2021 · ref. 8 · n 16 · S3 25 norgaard2021neuroimage
- PET H3 [11C]GSK189254 · Gallezot et al. 2017 · ref. 88 · n 8 · S3 26 gallezot2017jcerebbloodflowmetab
- PET M1 [11C]LSN3172176 · Naganawa et al. 2021 · ref. 81 · n 24 · S3 27 naganawa2020jnuclmed
- PET NMDAR [18F]GE-179 · Galovic et al. 2021 · McGinnity et al. 2014 · ref. 84–86 · n 29 · S3 28 galovic2021preprint · S3 29 galovic2021neuroimage · S3 30 mcginnity2014JNM
- PET mGluR5 [11C]ABP688 · Rosa-Neto & Kobayashi · Table 1 · n 22 · S3 31 PI: Pedro Rosa-Neto
- PET mGluR5 [11C]ABP688 · DuBois et al. 2016 · ref. 87 · n 28 · S3 32 dubois2016eurjnuclmedmolimaging
- PET mGluR5 [11C]ABP688 · Smart et al. 2019 · ref. 52 · n 73 · S3 33 smart2019eurjnuclmedmolimaging
- PET MOR [11C]CARFENTANIL · Turtonen et al. 2021 · ref. 101 · n 39 · S3 34 turtonen2021biolpsychiatrycnni
- PET MOR [11C]CARFENTANIL · Kantonen et al. 2020 · ref. 93 · n 204 · S3 35 kantonen2020neuroimage
- PET NET [11C]MRB · Hesse et al. 2017 · ref. 102 · n 10 · S3 36 hesse2017eurjnuclmedmolimaging
- PET NET [11C]MRB · Ding et al. 2010 · ref. 65–68 · n 77 · S3 37 ding2010synapse
- PET VAChT [18F]FEOBV · Schmitz & Spreng · PREVENT-AD · Table 1 · n 3 · S3 38 PI: Taylor W. Schmitz & R. Nathan Spreng (with Prevent AD)
- PET VAChT [18F]FEOBV · Tuominen & Guimond · Table 1 · n 4 · S3 39 PI: Lauri Tuominen & Synthia Guimond
- PET VAChT [18F]FEOBV · Bedard et al. 2019 · ref. 83 · n 5 · S3 40 bedard2019sleepmed
- PET VAChT [18F]FEOBV · Aghourian et al. 2017 · ref. 82 · n 18 · S3 41 aghourian2017molpsychiatry


For S3 row 23 see also https://www.ppmi-info.org/. S3 row 28 uses the Table 1 count for the GE-179 vector. The rows of 10, 10 and 9 remain visible. References withheld from slices for lack of a matching S3 record are MADAM and fluorodopa.
```

## Simulated ultrasound · Cohen Hillel

```text
# Simulated ultrasound · R22

Adam Cohen Hillel (2026), twsim. Simulating Ultrasound Brain Sensing Through the Human Skull. Preprint https://doi.org/10.48550/arXiv.2612.37103
https://github.com/adamcohenhillel/ultrasound-brain-sensing-simulator/tree/4498679bc63220e4e4fc4b6b59bc8586e99b3bec
https://github.com/adamcohenhillel/ultrasound-brain-sensing-simulator/blob/4498679bc63220e4e4fc4b6b59bc8586e99b3bec/DATA.md

The MIT license covers twsim software. The data and figures are separate. This noncommercial research edition contains our own illustrations and checks of public numerical examples and tables. No CT, MRI, individual task responses, clinical identifiers, third-party software or source artwork are included in these derivatives.

H1 derives from Alexander Hunold, Daniel Güllmar and Jens Haueisen (2019), CT Dataset of a Human Head, https://doi.org/10.5281/zenodo.3374839, CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Simulation and processing by Adam Cohen Hillel. A group HCP contrast guided approximate placement in the simulation, https://identifiers.org/neurovault.image:3142. No task image is included.

H2–H20 summaries derive from SynthRAD2023, https://doi.org/10.5281/zenodo.7260705, Thummerer et al. https://doi.org/10.1002/mp.16529, CC BY-NC 4.0 https://creativecommons.org/licenses/by-nc/4.0/.

Changes by NLT143 Research in 2026 include recoding of the simulated H1 section and relative background magnitude, new color scales, transfer calculations, comparison of receiver calls and a check of published rounding. Numeric adaptations retain the underlying attribution and noncommercial restrictions as applicable. No endorsement or warranties. Research and education only.
```

## GABA · sites B and E in 6HUP

```text
One engineered receptor. Human protein chains and two modeled GABA molecules.
Masiulis et al., Nature (2019). PDB 6HUP, revision 7. CC0-1.0 data.
https://doi.org/10.2210/pdb6hup/pdb
https://doi.org/10.1038/s41586-018-0832-5
https://creativecommons.org/publicdomain/zero/1.0/
ABU HETATM and intra-ligand CONECT extraction, display colors, 3D measurements and prediction comparison by NLT143 RESEARCH.
Receptor ATOM records within human DBREF ranges and ABU 501 on chains B and E only. No hydrogens added. Other components and missing positions omitted. Distances do not indicate bonding, functional effect or precision.
Internal geometry of two co-refined sites in one structure. No independent preparation, tissue location or response prediction.
```

## ECoG finger movement

```text
# Brainweave · finger movement study

**NLT143 RESEARCH** · [@davidtphung](https://x.com/davidtphung)

## Methods and source statements

The following two statements accompany all excerpts and derivatives. The first is reproduced from the fingerflex study notes. The second comes from the library notice. The reference in the first statement is [Miller and colleagues, 2012](https://doi.org/10.1371/journal.pcbi.1002655).

> Ethics statement: All patients participated in a purely voluntary manner, after providing informed written consent, under experimental protocols approved by the Institutional Review Board of the University of Washington (#12193). All patient data was anonymized according to IRB protocol, in accordance with HIPAA mandate. These data originally appeared in the manuscript “Human Motor Cortical Activity Is Selectively Phase- Entrained on Underlying Rhythms” published in PLoS Computational Biology in 2012 [Reference].

> All patients participated in a purely voluntary manner, after providing informed written consent, under experimental protocols approved by the Institutional Review Board of the University of Washington (#12193). All patient data was anonymized according to IRB protocol, in accordance with HIPAA mandate. It was made available through the library described in "A Library of Human Electrocorticographic Data and Analyses" by Kai Miller, freely available at https://searchworks.stanford.edu/view/zk881ps0522 .

## Attribution and rights

Kai J. Miller. [A library of human electrocorticographic data and analyses](https://purl.stanford.edu/zk881ps0522), Stanford Digital Repository. [Library article](https://doi.org/10.1038/s41562-019-0678-3), Nature Human Behaviour, 2019. Fingerflex task. Original recordings and all derived numeric data and illustrations from this task in Brainweave retain [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). Credit the source authors, preserve both statements, identify further changes and share adaptations under the same license. No endorsement implied.

Kai J. Miller, Dora Hermes, Christopher J. Honey, Adam O. Hebb, Nick F. Ramsey, Robert T. Knight, Jeffrey G. Ojemann and Eberhard E. Fetz. [Human Motor Cortical Activity Is Selectively Phase-Entrained on Underlying Rhythms](https://doi.org/10.1371/journal.pcbi.1002655), PLOS Computational Biology 8, e1002655, 2012.

[NEMAR IEEG004, 1.0.2](https://doi.org/10.82901/nemar.nm000352) supplies the provenance index, calibration documentation and original task description. The exact fingerflex originals are hosted in a [public copy](https://github.com/Sarah-Xu-08/raclette-group-1/tree/4d2bdd76f3ab47c3d358fb730b1e0e59996cc98a/FingerFlex_data). We verify file identity using the [NEMAR original SHA-256 entries](https://github.com/nemarDatasets/nm000352/blob/1c436ae6053c01173ac872434cce10b57f70c400/sourcedata/stanford-purl-zk881ps0522/srcadd_provenance_2026-10-07.json). Other repositories' code and individual head images are excluded. [Registry](sources.json).

Brainweave changes include pseudonymous session numbering, selection of windows and channels, unit conversion, aggregation of glove traces, quality checks, spectral summaries, illustrative classification and interactive plots. Results and judgments are our own. No personal medical interpretation. Source sensor categories remain in the study frame. No transformation to an atlas, inference of identity or assertion about private intent.
```

## Music listening · 29 ECoG recordings

```text
Music listening · 29 human ECoG recordings

Ludovic Bellier, Anaïs Llorens, Déborah Marciano, Aysegul Gunduz, Gerwin Schalk, Peter Brunner and Robert T. Knight (2023). Music can be reconstructed from human auditory cortex activity using nonlinear decoding models. PLOS Biology 21, e3002176.
https://doi.org/10.1371/journal.pbio.3002176

Data released under Creative Commons Attribution 4.0 International
https://doi.org/10.5281/zenodo.7876019
https://creativecommons.org/licenses/by/4.0/
NEMAR derivative nm000356 v1.0.2, BIDS transcription, digest list and data documentation
https://github.com/nemarDatasets/nm000356/tree/40c5b9c4c7f02c41f4ddaab2437773262f6d8a70

Brainweave matched the original matrices against the published digest list, validated labels, excluded flagged contacts, masked incomplete windows, aggregated the dimensionless high-frequency envelopes in 200 ms intervals (last 120 ms), rounded positions to 0.001 mm and computed a descriptive shifted-time comparison. Decimal precision is not anatomical accuracy. Registration error and MNI variant are unknown. The stimulus audio is omitted. The site's optional original score is separate. No endorsement is implied.
```

## Visual recognition · SEEG event times

```text
Visual event audit · Human · SEEG · 140 participants · 12 eligible for both marker classes

Corentin Jacques, Jacques Jonas, Sophie Colnat-Coulbois and Bruno Rossion. Concurrent category-selective neural activity across the ventral occipito-temporal cortex supports a non-hierarchical view of human visual recognition. eLife reviewed preprint, 2025.
https://doi.org/10.7554/eLife.109640.1
https://doi.org/10.17605/OSF.IO/2QZYM
https://github.com/nemarDatasets/nm000487/tree/e6b13f81b27d656b651838a7ec97f8c0e59fadf5

CC BY 4.0 for the NEMAR derivative. Attribution and disclaimer apply.
https://creativecommons.org/licenses/by/4.0/legalcode

NLT143 RESEARCH aggregated published event tables and checked timing boundaries. The public viewer receives only counts. No SEEG waveforms were read or redistributed. MEASURED describes the reported event markers. Coordinates are Talairach labels. Their error and registration to MNI are unknown. A missing waveform or model evaluation remains GAP.
```

## Ledger · listening conversion

```text
NeuroAtlas listening data notice

Credit for the released measurements and derived displays
Ludovic Bellier, Anaïs Llorens, Déborah Marciano, Aysegul Gunduz, Gerwin Schalk,
Peter Brunner and Robert T. Knight (2023). Music can be reconstructed from
human auditory cortex activity using nonlinear decoding models.
PLOS Biology 21(8), e3002176. https://doi.org/10.1371/journal.pbio.3002176
Data https://doi.org/10.5281/zenodo.7876019
BIDS packaging by the iEEG-NEMAR campaign, https://doi.org/10.82901/nemar.nm000356
License https://creativecommons.org/licenses/by/4.0/

NLT143 RESEARCH selected P01, kept the published high-frequency activity for
55 unflagged contacts, converted to little-endian float32, retained the
source positions and mask for 64 contacts and produced summary graphics,
pairwise correlations and a comparison of two time intervals. Preserve
attribution and the license link. Mark any further modifications. The
authors and institutions have not endorsed this viewer.

The following original NEMAR notice applies to the data. It grants no rights
to the commercial song. Its README refers to the upstream NEMAR README at
https://github.com/nemarDatasets/nm000356/blob/40c5b9c4c7f02c41f4ddaab2437773262f6d8a70/README.md

This dataset is a BIDS packaging of Zenodo record 10.5281/zenodo.7876019, released by its authors under the
Creative Commons Attribution 4.0 International licence (CC BY 4.0):
https://creativecommons.org/licenses/by/4.0/legalcode
The music stimulus files of that record are not included (third-party copyright; see README).
```

## Ledger · hand cue order

```text
# Two reported study days · task markers

Lincong Pan, Kun Wang, Lichao Xu, Xinwei Sun, Weibo Yi, Minpeng Xu and Dong Ming. Cross-session hand motor imagery study, 2023. Paper https://doi.org/10.1088/1741-2552/ad0a01 · Dataset https://doi.org/10.7910/DVN/251NOW · NEMAR Pan2023 BIDS derivative 1.0.0 https://doi.org/10.82901/nemar.nm000291 · https://github.com/nemarDatasets/nm000291/tree/3a8bec7b7a6c764336a612a75aaba3182712b082 · CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/

Brainweave paired the named task annotations, checked the clock and computed a position-only control and descriptive uncertainty. Human, 14 paired folders. The release reports ethics approval TJUE-2021-062 and written informed consent. No EEG voltage or behavior from this study is displayed. Task order cannot establish what a participant intended. Research only.
```

## MC Maze · macaque reaching

```text
# MC_Maze_Large workshop data

**Data** · Mark Churchland and Matthew Kaufman (2022), [MC_Maze_Large, macaque primary motor and dorsal premotor cortex spiking activity during delayed reaching](https://dandiarchive.org/dandiset/000138/draft). DANDI 000138, one rhesus macaque, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Metadata and license snapshot](https://github.com/dandisets/000138/blob/9b727ec8af566ba7288d8f8a0250579dd84ad495/dandiset.yaml). [Neural population dynamics during reaching](https://doi.org/10.1038/nature11129). [Neural Latents Benchmark](https://neurallatents.github.io/).

**Derivative** · [CATNIP Laboratory, Latent dynamics workshop](https://github.com/catniplab/latent_dynamics_workshop/blob/2b7e8ef2daa06515d6e4fccdc7f3d317967caab6/mc_maze/data/monkey.hdf5). The [script at the file revision](https://github.com/catniplab/latent_dynamics_workshop/blob/72e00f87c4a1ddaa5e251dfcc224dac12cd09b9f/mc_maze/data_preprocessing.py) names 000138, converts sorted spikes to 5 ms counts and offsets the velocity window by 80 ms. The stored train and validation keys contain 499 reaches. No official hidden test scores or validation trial-type labels are supplied here. The exact original NWB file revision is unknown.

**Changes** · NLT143 RESEARCH, Brainweave Ledger, 28 December 2026. Count values recoded losslessly as integers. Retained the original ordering and numeric velocity values. Aligned overlapping windows with the reported timing, marked uncertain units and absent coordinates, and calculated research predictions. The two-dimensional motion data are offline estimates from the source. A trial excerpt is one reach from the same animal. No claim of anatomical localization of an individual unit, live forecasting, human transfer, clinical utility or author endorsement.

**Workshop software notice**

~~~
MIT License

Copyright (c) 2022 CATNIP Laboratory

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

~~~
```

## P300 · task markers

```text
# Public P300 task annotations

**NLT143 RESEARCH** · [@davidtphung](https://x.com/davidtphung) · 28 December 2026 UTC

## Music and copy-spelling

Andreas Pinegger, Hannah Hiebel, Selina C. Wriessnegger and Gernot R. Müller-Putz. EEG Data for “Composing only by thought: novel application of the P300 brain-computer interface”. [Zenodo 838543](https://doi.org/10.5281/zenodo.838543) · [PLOS ONE 2017](https://doi.org/10.1371/journal.pone.0181584) · [NEMAR nm001783, 1.1.1](https://doi.org/10.82901/nemar.nm001783) · [BIDS revision](https://github.com/nemarDatasets/nm001783/tree/635e9449aaec083a5a5dd2b1957bb4e96b00e279).

The release reports written informed consent and approval from the Ethic Committee of the Medical University of Graz. Human, 18 people. The task record includes classifier selections, screen events and undocumented codes. Attended symbols and the accuracy of the classifier remain unknown in this audit.

## Spelling across electrode sets

Sandra-Carina Noble, Tomas Ward and John Ringwood. EEG Data from a Within-Subjects Study Comparing P300 Speller Performance with Different Electrode Sets. [Zenodo 13870023](https://doi.org/10.5281/zenodo.13870023) · [IEEE EMBC 2024](https://doi.org/10.1109/embc53108.2024.10782158) · [NEMAR nm001791, 1.0.3](https://doi.org/10.82901/nemar.nm001791) · [BIDS revision](https://github.com/nemarDatasets/nm001791/tree/66c0beba778dea45b2c4b059f9c7aaa53821db17).

The release reports written informed consent and Maynooth University approval BSRESC-2023-36713. Human, 10 people. Target markers identify task labels. No private intent, text, individual capability or successful communication can be inferred.

## Rights and changes

Both NEMAR releases specify [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Preserve the credits, identify changes and link the license. The corresponding data derivatives and visualizations here carry the same CC BY 4.0 terms. No endorsement by the authors or institutions.

Brainweave extracted de-identified event tables, electrode order, relative numeric marker pairs and selected technical metadata. It removed header and clock fields, compared the clocks, indexed trials, computed label-only controls and drew the charts. No voltage bytes, subject tables, absolute dates, external audio, compositions, messages or images from these studies are included. No association between samples across studies. Research only.
```

## Ledger · optical metadata

```text
# InterGenSynchrony · public technical sidecars

Moffat, R., & Cross, E. S. (2026). InterGenSynchrony Dataset [Data set]. OpenNeuro. https://openneuro.org/datasets/ds008192 · Version 1.0.5 · https://doi.org/10.18112/openneuro.ds008192.v1.0.5 · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) in the release README and dataset description. [Git snapshot](https://github.com/OpenNeuroDatasets/ds008192/tree/70d0eef317cc14ae31eb3a94fbd050c02a44308f). The cited ethics reference is ETH Zurich 2024-N-265. This edition makes no assertion about consent beyond the published release.

Brainweave read selected released channel, optode and event tables, documentation and pointer text. Human, 122 participants in 61 pairs. Public file digests can identify a release record. Local letters and ordinals keep the interface simple and do not confer anonymity. No linkage to identities, demographics, personal responses, or other studies. SNIRF signal bytes and digitized positions were unavailable. No clinical use or estimate of neural coupling.

The geometry test uses [Universal Brain Model](https://github.com/facebookresearch/universal-brain/tree/57091e4458ab1a97f2507bd05e66a4dfb182b212) 0.1.1 and [NeuralFetch](https://pypi.org/project/neuralfetch/0.5.0/) / [NeuralTrain](https://pypi.org/project/neuraltrain/0.5.0/) 0.5.0 preprocessing, under the individual code licenses. No checkpoint or training data is distributed by the probe. UBM weights require separate non-commercial terms. The model test works only with coordinate assumptions and empty placeholder headers. All frame interpretations are MODELED.
```

## Ledger · benchmark methods

```text
Meta Platforms, Inc. and affiliates · Universal Brain Model 0.1.1 and NeuroAI 0.5.0 · MIT code · weights CC BY-NC 4.0 excluded. Task citations and BIDS header references are available in the study map. No new participant files.
```

## Ledger · Model comparison

```text
Meta Platforms, Inc. and affiliates · NeuralBench documentation d275466 and MIT score tables dated 8 December 2026. Independent comparison of the reported summaries. Example counts and grouping labels from Banville et al., Universal Brain Model, Figs. S3–S7. No model weights or test recordings.
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Depth · switch markers

```text
Please cite Hammer J, Kajsova M, Kalina A, Krysl D, Fabera P, Kudr M, Jezdik P, Janca R, Krsek P, Marusic P (2024) Antagonistic behavior of brain networks mediated by low-frequency oscillations: electrophysiological dynamics during internal-external attention switching. Communications Biology 7:1105, doi:10.1038/s42003-024-06732-2, and the data record doi:10.5281/zenodo.12796062. NEMAR derivative 10.82901/nemar.nm000404 v1.0.2 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · Checked timing against markers and channel labels against coordinates, removed personal metadata, numbered files, converted six-decimal fractions to millionths, added quality flags, splits and order controls.
```

## Movie · clocks and locations

```text
Keles U, Dubois J, Le KJM, Tyszka JM, Kahn DA, Reed CM, Chung JM, Mamelak AN, Adolphs R, Rutishauser U (2024). Multimodal single-neuron, intracranial EEG, and fMRI brain responses during movie watching in human patients. Scientific Data 11, 214. DOI 10.1038/s41597-024-03029-1. DANDI 000623 version 0.240227.2023, NEMAR nm000357 version 1.0.0 and OpenNeuro ds004798 version 1.0.5. Stripped technical fields. Compared task onsets and session-qualified coordinates. Matched declared NWB keys. No payloads verified. NEMAR and DANDI CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · OpenNeuro CC0. Timing rounded to microseconds. No movie, imaging or response data.
```

## Ledger · Grip contacts

```text
Merk et al. (2022), eLife 11:e75126 · doi:10.7554/eLife.75126 · Harvard Dataverse doi:10.7910/DVN/IO2FLM · NEMAR nm000405 derivative 1.0.3, doi:10.82901/nemar.nm000405 · CC0 1.0. Contact and channel tables only. Coordinates and nearby labels are modeled. No voltage or force samples.
```

## Ledger · Image times

```text
Gong et al. (2023), Natural Object Dataset (NOD) · doi:10.1038/s41597-023-02471-x · OpenNeuro ds004496 v2.1.2, CC0 1.0. Derived ImageNet task times, durations and class codes only. No images or fMRI values. Window and timing comparisons are models.
```

## Ledger · Past-only replay

```text
Miller fingerflex, CC BY-SA 4.0 · Kalunga et al., CC0. NLT143 RESEARCH calculated aggregate voltage features and modeled changes in separate studies. No embeddings or trained weights. Keep the two Miller statements with all ECoG results.
```

## Ledger · Spatial identity

```text
NLT143 RESEARCH · Human group reference. Derived aggregates and two example locations. No recording, group surface, individual transform or model weights. Keep notices with excerpts.

HCP and Connectome Coordination Facility, HCP Pipelines. Copyright 2011-2021. No endorsement.

Romuald A. Janik, hcp-utils. Copyright 2019.

Glasser et al. (2016), A multi-modal parcellation of human cerebral cortex. https://doi.org/10.1038/nature18933

Van Essen et al. (2012), Parcellations and hemispheric asymmetries of human cerebral cortex analyzed on surface-based atlases. https://doi.org/10.1093/cercor/bhr291

TemplateFlow fsLR by Coalson, Glasser, Harms and Van Essen. Curated by Esteban.

# HCP Pipelines

## License (except for files/folders mentioned below in ["Other licenses"](#other-licenses)

Human Connectome Project [Pipelines][Pipelines] = THIS SOFTWARE

Copyright (c) 2011-2021 [The Human Connectome Project][HCP] and [The Connectome Coordination Facility][CCF]

Redistribution and use in source and binary forms, with or without modification,
is permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice,
  this list of conditions, and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions, and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* The names of Washington University in St. Louis, the University of Minnesota,
  Oxford University, the Human Connectome Project (or HCP), or any contributors
  to this software may *not* be used to endorse or promote products derived
  from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS
OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

<!-- References -->

[HCP]: https://www.humanconnectome.org
[Pipelines]: https://github.com/Washington-University/HCPpipelines
[CCF]: https://www.humanconnectome.org

## Other licenses

`global/matlab/@gifti` is copyright Guillaume Flandin, released under GPL v2+, see `global/matlab/@gifti/gifti-1.6/LICENCE`

`global/matlab/cifti-matlab/@xmltreemod` is copyright Guillaume Flandin, released under LGPL v3+, see `global/matlab/cifti-matlab/@xmltreemod/LICENSE`

`global/matlab/cifti-matlab/private/read_nifti2_hdr.m` is adapted from a file from ft_cifti, and is additionally copyright Robert Oostenveld, released under either BSD 2-clause or GPL v3+, see `global/matlab/cifti-matlab/LICENSE`

`global/fsl/etc/matlab` is copyright The University of Oxford, released under BSD 2-clause, see `global/fsl/etc/matlab/LICENSE`

`tICA/scripts/FastICA_25` is copyright Aalto University, released under GPL v2, see `tICA/scripts/FastICA_25/LICENSE`

`tICA/scripts/icasso122` is copyright Juha Vesanto, Johan Himberg and the SOM toolbox programming team, released under GPL v2+, see `tICA/scripts/icasso122/README_license.txt`

Compiled matlab binaries are released under some combination of these licenses, with some or all of the above copyright holders, as some of these matlab source files are compiled into them.


MIT License

Copyright (c) 2019 by Romuald A. Janik

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Ledger · Five device inputs

```text
NLT143 RESEARCH · R12. Five generated files. No person, recording or pretrained weights. CPU tests of Universal Brain 0.1.1 and NeuroAI 0.5.0. Group fMRI template credits and license notices are included under Spatial identity.
```

## Five signals · Universal Brain Model

```text
NLT143 RESEARCH · 29 December 2026. Reanalysis of published NeuralBench means (Meta, MIT) and a four-second excerpt from the existing listening study (Bellier et al., CC BY 4.0, human, one listener). The guide includes versions, transformations, terms and attribution. No audio or model weights.
```

## Timing study · displayed event extracts

```text
Keles U, Dubois J, Le KJM, Tyszka JM, Kahn DA, Reed CM, Chung JM, Mamelak AN, Adolphs R, Rutishauser U (2024). Multimodal single-neuron, intracranial EEG, and fMRI brain responses during movie watching in human patients. Scientific Data 11, 214. DOI 10.1038/s41597-024-03029-1. DANDI 000623 version 0.240227.2023, NEMAR nm000357 version 1.0.0 and OpenNeuro ds004798 version 1.0.5. Brainweave selected the largest missed timing errors per condition, converted onsets to milliseconds and compared masked events to two time estimates. NEMAR CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · OpenNeuro CC0. No neural, behavioral or video payloads.
```

## Galaxy · evidence map

```text
# Brainweave Galaxy · research and noncommercial use

The [public NeuroAtlas export](https://sere.davidtphung.com/neuroatlas/data/sources.html) supplies the geometry, summaries, sample selection, evidence flags, time series and reported data gaps. See [registry](data/registry.json) for the exact source revision, URLs, hashes, versions and source-specific rights. The site’s license checks are upstream attestations. Keep them separate from a new permission review for any further use.

Changes here include auditing identities, excerpting selected fields, omitting donor links, recompressing for display, creating the mapping task list, rendering the data and estimating time-series forecasts. These changes do not imply endorsement. All BigBrain-derived material here remains under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Preserve the attribution, terms and indication of changes on further distributions. Other studies retain their own terms.

- Amunts et al., Science 340, 1472–1475 (2013), BigBrainRelease.2015, CC BY-NC-SA 4.0.
- Allen Institute for Brain Science, Human Reference Atlas 3D (2020, CC BY 4.0), Human Brain Atlas, Allen Mouse Brain Atlas CCFv3, Cell Types Database and Mouse Brain Connectivity Atlas. The ontology, mouse atlas, physiology and tracer records follow the [Allen terms](https://alleninstitute.org/legal/terms-use/).
- Shapson-Coe et al., Science (2024), [H01](https://h01-release.storage.googleapis.com/landing.html), CC BY 4.0. One sample from one patient. The source’s unknowns are paraphrased, with no manuscript redistribution.
- Janelia FlyEM, male CNS v1.0 and hemibrain v1.2, CC BY 4.0. Fish1 is a reference only. No Fish1 segmentation data are copied.
- [ZAPBench](https://openreview.net/forum?id=oCHsDpyawq), release 20240930, CC BY 4.0. One larva. Display values have been subsampled and quantized by the source.
- RCSB Protein Data Bank 3KG2, CC0. AlphaFold DB, AF-P42262-F1 v6, CC BY 4.0. The protein models have no position in a brain.

The interactive source panel includes the individual credits and a route back to the pinned public data. No clinical use.
```

## Brain GPS

```text
# Brain GPS · source notices · 2026-12-28

**NLT143 RESEARCH** · [@davidtphung](https://x.com/davidtphung)

The educational routes and associative network are Brainweave illustrations. Their dots are either sample anchors in the modified Cell Locator atlas or symbolic steps. All associated Cell Locator, MNI and Uberon notices in Sources apply. Route segments are not reconstructions of fibers. Delay, propagation speed, individual localization and registration of other studies to this reference are unknown.

## Paired fNIRS

Yilei Zheng, Kai Tian, Boxue Shan, Teng Han, Bohao Tian, Quanying Liu, Xinke Shen, Cong Peng, Peng Su and Dangxiao Wang. *A dyadic fNIRS hyperscanning dataset for cooperative visuomotor control with haptic interaction*, version 1.0.0. [Dataset DOI](https://doi.org/10.57760/sciencedb.46254) · [accompanying technical-validation description and cited study](https://github.com/ZHENG-zyl/Coopvisuomotor_fNIRS/tree/7ec2b8cab5e7094afc0deb971ac9bfa8416b74e3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Copyright 2026 the dataset authors. The repository does not give a separate article DOI in its citation file. Check the accompanying descriptor for updates. This viewer reshapes the authors’ group HbO/HbR time series, rounds means and standard errors to six decimals, joins channels to the authors’ pair indices and selects wavelet coherence fields from their published comparison tables. All statistical tests shown for fNIRS are from those tables. No new alignment or raw processing. No endorsement implied.

## Task and behavior records

The following OpenNeuro releases specify [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Dates, full author lists, release commits and checksums are available through the Brain GPS registry. Changes include selection of task windows, rounded millisecond clocks, removal of words, aggregation and descriptive comparisons.

- Zhou, Zamm, Christensen, Rao and Loehr. [Joint agency EEG](https://doi.org/10.18112/openneuro.ds007471.v1.0.0). Music-box timing markers only.
- Herrema and Kahana. [Free recall with repeated items](https://doi.org/10.18112/openneuro.ds005411.v1.0.0). Target and unique recall counts, held-out probabilities and participant resampling.
- Morris, Cruz, Kainth and Ferris. [Visual occlusions on a treadmill](https://doi.org/10.18112/openneuro.ds007222.v1.0.0). Gait and occlusion events.
- Jacobsen and Ferris. [Mobile EEG split-belt walking study](https://doi.org/10.18112/openneuro.ds004475.v1.0.3). Selected gait markers.
- Groen et al. [Visual ECoG](https://doi.org/10.18112/openneuro.ds004194.v3.0.0). One six-category stimulus run.
- Zada et al. [Podcast ECoG](https://doi.org/10.18112/openneuro.ds005574.v1.0.3). First 30 seconds of word intervals. No transcript or audio.
- Rankaduwa et al. [DuoRhythm](https://doi.org/10.18112/openneuro.ds008322.v1.0.9). Paired event timing only.

## Educational references

J. Gordon Betts et al., [Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e), OpenStax, Rice University, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selected systems summarized and simplified. The Memory section links to Psychology 2e by Spielman, Jenkins and Lovett for reading. No text or images from that book are distributed. The artificial network is an original teaching example inspired by [Hopfield 1982](https://doi.org/10.1073/pnas.79.8.2554). It is not an implementation of human memory.
```
