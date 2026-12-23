export const GET_PORTFOLIO_DATA = `
query getPortfolioData($locales: [Locale!] = [pt_BR, en]) {
  projects(first: 100, orderBy: createdAt_DESC, locales: $locales) {
    id
    name
    description
    urlProject
    urlRepo
    category
    createdAt
    thumbnail {
      url
    }
    technologies {
      id
      name
      iconSvg
    }
  }
  experiences(orderBy: finishedAt_DESC, locales: $locales) {
    id
    companyName
    typeJob
    role
    description
    startedAt
    finishedAt
  }
  about(where: {id: "clvmwke3c098907kgbf6stv1t"}, locales: $locales) {
    introduction {
      html
    }
    profilePicture {
      url
    }
  }
}
`;
